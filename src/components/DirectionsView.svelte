<script>
  import { playAudio, stopAudio } from '../lib/audio.js';

  let {
    section,
    difficulty = 'standard',
    stepNumber = 1,
    totalSteps = 3,
    canGoBack = true,
    onBack,
    onBegin,
    onNotify
  } = $props();

  let isBeginner = $derived(difficulty === 'beginner');
  let isPtesol = $derived(difficulty === 'ptesol');
  let isPtesolPractice = $derived(difficulty === 'ptesol_practice');

  function testAudio() {
    const ok = playAudio(
      'AUDIO-CHECK',
      [{ speaker: 'Narrator', text: 'Audio check. Welcome to the TOEFL ITP Listening Comprehension section.' }],
      (st) => {
        if (st.error) onNotify?.(st.error, 4000);
      }
    );
    if (!ok) {
      onNotify?.('Web Speech API tidak tersedia di browser ini.', 3500);
    }
  }

  function handleBack() {
    stopAudio();
    onBack?.();
  }

  function handleBegin() {
    stopAudio();
    onBegin?.();
  }
</script>

<div class="min-h-screen grid place-items-center p-5 bg-gradient-to-b from-navy-50 to-[#f5f7fa]">
  <div class="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-9 shadow-lg">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
      <div class="flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-navy-900 bg-navy-100 px-3 py-1 rounded-full">
          {section.badge}
        </span>
        {#if isBeginner}
          <span class="text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full">
            Practice Pemula
          </span>
        {:else if isPtesol}
          <span class="text-xs font-bold text-rose-800 bg-rose-100 border border-rose-200 px-3 py-1 rounded-full">
            PTESOL UPI
          </span>
        {:else if isPtesolPractice}
          <span class="text-xs font-bold text-amber-800 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full">
            Practice PTESOL
          </span>
        {/if}
      </div>
      <span class="text-xs font-semibold text-slate-500">
        Bagian {stepNumber} dari {totalSteps}
      </span>
    </div>

    <h1 class="text-2xl font-extrabold text-navy-950 mb-1.5">{section.directions.headline}</h1>
    <p class="text-sm font-semibold {isPtesol ? 'text-rose-800' : isPtesolPractice ? 'text-amber-700' : isBeginner ? 'text-emerald-700' : 'text-gold-600'} mb-4">
      {section.directions.subtitle}
    </p>
    <p class="text-sm sm:text-base text-slate-600 mb-5">{section.directions.intro}</p>

    <div class="flex flex-col gap-2.5 mb-5">
      {#each section.directions.parts as p}
        <div class="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
          <strong class="block text-sm text-navy-900 mb-0.5">{p.name}</strong>
          <span class="text-xs sm:text-sm text-slate-600">{p.desc}</span>
        </div>
      {/each}
    </div>

    <div class="flex items-start gap-3 rounded-xl px-4 py-3.5 mb-5 border {isPtesol
      ? 'bg-rose-50 border-rose-200 text-rose-900'
      : isPtesolPractice
        ? 'bg-amber-50 border-amber-200 text-amber-900'
        : isBeginner
          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
          : 'bg-navy-50 border-navy-100 text-navy-800'}">
      <svg class="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
      <p class="text-xs sm:text-sm leading-relaxed">{section.directions.tip}</p>
    </div>

    {#if section.id === 'listening'}
      <div class="border border-dashed border-slate-300 rounded-xl px-4 py-3.5 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <strong class="block text-sm text-navy-900">Uji Suara Perangkat</strong>
          <span class="text-xs text-slate-500">Pastikan speaker atau earphone Anda terdengar jelas sebelum memulai.</span>
        </div>
        <button
          type="button"
          onclick={testAudio}
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer transition"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
          Tes Audio
        </button>
      </div>
    {/if}

    <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
      {#if canGoBack}
        <button
          type="button"
          onclick={handleBack}
          class="px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          Kembali ke Beranda
        </button>
      {:else}
        <div></div>
      {/if}

      <button
        type="button"
        onclick={handleBegin}
        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm shadow-sm transition cursor-pointer {isPtesol
          ? 'bg-rose-900 hover:bg-rose-800'
          : isPtesolPractice
            ? 'bg-amber-700 hover:bg-amber-800'
            : isBeginner
              ? 'bg-emerald-700 hover:bg-emerald-800'
              : 'bg-navy-900 hover:bg-navy-800'}"
      >
        <span>Mulai Bagian Ini</span>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  </div>
</div>
