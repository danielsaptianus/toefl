<script>
  import { getAudioState, playAudio, setAudioRate, stopAudio, togglePauseAudio } from '../lib/audio.js';

  let {
    trackId,
    track,
    playsUsed = 0,
    maxPlays = undefined,
    unlimitedReplay = false,
    allowTranscriptToggle = false,
    onConsumePlay,
    onNotify
  } = $props();

  const speedOptions = [
    { rate: 0.85, label: '0.85x' },
    { rate: 0.96, label: '1.0x' },
    { rate: 1.12, label: '1.15x' }
  ];

  let supported = $state(true);
  let isPlaying = $state(false);
  let isPaused = $state(false);
  let progress = $state(0);
  let currentSpeaker = $state('');
  let lineIndex = $state(0);
  let totalLines = $state(0);
  let playbackRate = $state(0.96);
  let errorMsg = $state('');
  let showScript = $state(false);
  let completedOnce = $state(false);

  let isUnlimited = $derived(Boolean(unlimitedReplay || track?.unlimitedReplay));
  let effectiveMaxPlays = $derived(track?.maxPlays ?? maxPlays ?? 2);
  let playsLeft = $derived(
    isUnlimited ? Infinity : Math.max(0, effectiveMaxPlays - playsUsed)
  );
  let isActivePlaying = $derived(isPlaying && !isPaused);

  // Sync / stop ONLY when switching to a different audio track
  $effect(() => {
    const id = trackId;
    const st = getAudioState();
    supported = st.supported;
    playbackRate = st.playbackRate;
    showScript = false;
    completedOnce = false;
    errorMsg = st.supported
      ? ''
      : 'Browser Anda tidak mendukung pemutar suara otomatis (Web Speech API). Gunakan transkrip bantuan di bawah ini.';

    if (st.isPlaying && st.scriptId !== id) {
      stopAudio(true);
      isPlaying = false;
      isPaused = false;
      progress = 0;
      currentSpeaker = '';
      lineIndex = 0;
      totalLines = 0;
    } else if (st.isPlaying && st.scriptId === id) {
      isPlaying = true;
      isPaused = st.isPaused;
      currentSpeaker = st.currentSpeaker || '';
      lineIndex = st.lineIndex || 0;
      totalLines = st.totalLines || 0;
    } else {
      isPlaying = false;
      isPaused = false;
      progress = 0;
      currentSpeaker = '';
      lineIndex = 0;
      totalLines = 0;
    }
  });

  function startFromBeginning() {
    if (!track) return;

    if (!isUnlimited && playsLeft <= 0) {
      onNotify?.('Batas pemutaran untuk rekaman ini telah habis.');
      return;
    }

    onConsumePlay?.(trackId);
    errorMsg = '';
    completedOnce = false;

    playAudio(trackId, track.lines, (state) => {
      if (state.scriptId !== trackId) return;
      supported = state.supported;
      isPlaying = state.isPlaying;
      isPaused = state.isPaused;
      if (typeof state.progress === 'number') progress = state.progress;
      currentSpeaker = state.currentSpeaker || '';
      lineIndex = state.lineIndex ?? 0;
      totalLines = state.totalLines ?? (track?.lines?.length || 0);
      if (state.ended) completedOnce = true;
      if (state.error) errorMsg = state.error;
    });
  }

  function handlePlayClick() {
    if (!track) return;
    const st = getAudioState();

    if (st.isPlaying && st.scriptId === trackId) {
      togglePauseAudio();
      isPaused = !isPaused;
      return;
    }

    startFromBeginning();
  }

  function handleRestart() {
    stopAudio(true);
    isPlaying = false;
    isPaused = false;
    progress = 0;
    startFromBeginning();
  }

  function handleStop() {
    stopAudio();
    isPlaying = false;
    isPaused = false;
    progress = 0;
    currentSpeaker = '';
    lineIndex = 0;
    completedOnce = false;
  }

  function handleRate(opt) {
    playbackRate = opt.rate;
    setAudioRate(opt.rate);
    onNotify?.(`Kecepatan suara diatur ke ${opt.label}`, 1500);
  }
</script>

<div class="rounded-xl bg-gradient-to-br from-navy-950 to-navy-800 text-white p-4 sm:p-5 mb-5">
  <div class="flex items-center gap-3.5">
    <button
      type="button"
      onclick={handlePlayClick}
      disabled={!isUnlimited && !isPlaying && playsLeft <= 0}
      aria-label={isActivePlaying ? 'Jeda audio' : 'Putar audio'}
      class="w-11 h-11 rounded-full bg-gold-500 hover:bg-[#d99b31] disabled:bg-slate-600 disabled:cursor-not-allowed text-white grid place-items-center shrink-0 transition cursor-pointer"
    >
      {#if isActivePlaying}
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      {:else}
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
      {/if}
    </button>

    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2 flex-wrap">
        <strong class="text-sm sm:text-base">{track?.title}</strong>
        {#if isPlaying && currentSpeaker}
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300">
            {currentSpeaker}{#if totalLines > 0} ({lineIndex + 1}/{totalLines}){/if}
          </span>
        {:else if completedOnce}
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-slate-200">
            Selesai diputar
          </span>
        {/if}
      </div>
      <span class="block text-xs text-slate-300 mt-0.5">{track?.subtitle}</span>
    </div>

    <div class="flex items-end gap-[3px] h-5 {isActivePlaying ? 'opacity-100' : 'opacity-35'}" aria-hidden="true">
      <span class="w-[3.5px] h-1.5 bg-[#f6d594] rounded-sm {isActivePlaying ? 'eq-bar-anim' : ''}"></span>
      <span class="w-[3.5px] h-1.5 bg-[#f6d594] rounded-sm {isActivePlaying ? 'eq-bar-anim' : ''}" style="animation-delay: 0.15s"></span>
      <span class="w-[3.5px] h-1.5 bg-[#f6d594] rounded-sm {isActivePlaying ? 'eq-bar-anim' : ''}" style="animation-delay: 0.3s"></span>
      <span class="w-[3.5px] h-1.5 bg-[#f6d594] rounded-sm {isActivePlaying ? 'eq-bar-anim' : ''}" style="animation-delay: 0.45s"></span>
    </div>
  </div>

  <!-- Progress Bar -->
  <div class="h-1.5 bg-white/15 rounded-full overflow-hidden my-3.5">
    <div
      class="h-full bg-gradient-to-r from-[#f6d594] to-gold-500 rounded-full transition-[width] duration-150"
      style="width: {progress}%"
    ></div>
  </div>

  <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
    <div class="flex flex-wrap items-center gap-2">
      {#if isUnlimited}
        <span class="bg-emerald-400/18 text-emerald-200 border border-emerald-400/25 px-2.5 py-1 rounded-full font-semibold">
          Putar ulang: Tanpa batas (∞)
        </span>
      {:else}
        <span class="bg-white/12 px-2.5 py-1 rounded-full font-semibold text-slate-200">
          {#if playsLeft > 0}
            Sisa putar: {playsLeft}x
          {:else if isPlaying}
            Pemutaran terakhir...
          {:else}
            Batas putar habis
          {/if}
        </span>
      {/if}

      {#if isPlaying}
        {#if isUnlimited}
          <button
            type="button"
            onclick={handleRestart}
            class="px-2.5 py-1 rounded-md border border-white/25 text-slate-200 hover:bg-white/10 transition cursor-pointer"
          >
            Ulangi
          </button>
        {/if}
        <button
          type="button"
          onclick={handleStop}
          class="px-2.5 py-1 rounded-md border border-white/25 text-slate-200 hover:bg-white/10 transition cursor-pointer"
        >
          Berhenti
        </button>
      {:else if isUnlimited && completedOnce}
        <button
          type="button"
          onclick={handleRestart}
          class="px-2.5 py-1 rounded-md border border-emerald-300/40 text-emerald-200 hover:bg-emerald-400/15 transition cursor-pointer font-semibold"
        >
          Putar Ulang
        </button>
      {/if}

      {#if allowTranscriptToggle && supported && !errorMsg}
        <button
          type="button"
          onclick={() => (showScript = !showScript)}
          class="px-2.5 py-1 rounded-md border transition cursor-pointer font-semibold {showScript
            ? 'bg-white text-navy-950 border-white'
            : 'border-amber-300/40 text-amber-200 hover:bg-amber-400/15'}"
        >
          {showScript ? 'Sembunyikan Transkrip' : 'Lihat Transkrip'}
        </button>
      {/if}
    </div>

    <div class="flex items-center gap-1.5 text-slate-300" aria-label="Kecepatan suara">
      <span>Kecepatan:</span>
      {#each speedOptions as opt}
        <button
          type="button"
          onclick={() => handleRate(opt)}
          class="px-2 py-0.5 rounded border text-[11px] font-semibold transition cursor-pointer {playbackRate === opt.rate
            ? 'bg-white text-navy-950 border-white'
            : 'border-white/25 text-slate-200 hover:bg-white/10'}"
        >
          {opt.label}
        </button>
      {/each}
    </div>
  </div>

  <!-- Optional Beginner Transcript Drawer -->
  {#if allowTranscriptToggle && showScript && supported && !errorMsg && track}
    <div class="mt-3 pt-3 border-t border-white/15 text-xs">
      <div class="flex items-center justify-between mb-2 text-amber-200">
        <span class="font-semibold">Transkrip Bantuan (Mode Latihan)</span>
      </div>
      <div class="bg-black/30 rounded-lg p-3 text-slate-100 space-y-1.5 leading-relaxed">
        {#each track.lines as l}
          <div><strong class="text-[#f6d594]">{l.speaker}:</strong> {l.text}</div>
        {/each}
      </div>
    </div>
  {/if}

  <!-- Error / Unsupported Browser Fallback -->
  {#if !supported || errorMsg}
    <div class="mt-3 pt-3 border-t border-white/15 text-xs text-amber-200">
      <p class="mb-2">{errorMsg}</p>
      <button
        type="button"
        onclick={() => (showScript = !showScript)}
        class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition cursor-pointer"
      >
        {showScript ? 'Sembunyikan Transkrip' : 'Tampilkan Transkrip Bantuan'}
      </button>
      {#if showScript && track}
        <div class="mt-2.5 bg-black/30 rounded-lg p-3 text-slate-100 space-y-1.5 leading-relaxed">
          {#each track.lines as l}
            <div><strong>{l.speaker}:</strong> {l.text}</div>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>
