<script>
  import { onMount } from 'svelte';
  import { getDataset } from '../lib/datasets.js';
  import { formatTime } from '../lib/storage.js';
  import { stopAudio } from '../lib/audio.js';
  import AudioPlayer from './AudioPlayer.svelte';
  import NavigatorPanel from './NavigatorPanel.svelte';

  const LETTERS = ['A', 'B', 'C', 'D'];

  let {
    session,
    onSelectAnswer,
    onToggleFlag,
    onJumpQuestion,
    onConsumeAudioPlay,
    onTick,
    onFinishSection,
    onNotify
  } = $props();

  let mobileNavOpen = $state(false);
  let showConfirmModal = $state(false);
  let readingSize = $state('md');
  let warned5Min = false;
  let warned1Min = false;

  let dataset = $derived(getDataset(session.difficulty || 'standard'));
  let isBeginner = $derived((session.difficulty || 'standard') === 'beginner');
  let isPtesol = $derived((session.difficulty || 'standard') === 'ptesol');
  let isPtesolPractice = $derived((session.difficulty || 'standard') === 'ptesol_practice');
  let section = $derived(
    dataset.sections.find(s => s.id === session.sectionIds[session.currentSectionPos])
  );
  let question = $derived(
    section?.questions[session.currentQuestionIndex] ?? section?.questions[0]
  );
  let isLastSection = $derived(session.currentSectionPos === session.sectionIds.length - 1);
  let isLastQuestion = $derived(session.currentQuestionIndex === section.questions.length - 1);
  let selectedAnswer = $derived(session.answers[question.id]);
  let isFlagged = $derived(Boolean(session.flags[question.id]));

  let answeredCount = $derived(
    section.questions.filter(q => typeof session.answers[q.id] === 'number').length
  );
  let flaggedCount = $derived(
    section.questions.filter(q => Boolean(session.flags[q.id])).length
  );
  let unansweredCount = $derived(section.questions.length - answeredCount);
  let progressPct = $derived((answeredCount / section.questions.length) * 100);

  let currentPassage = $derived(
    section.id === 'reading' ? section.passages?.[question.passageId] : null
  );
  let currentTrack = $derived(
    section.id === 'listening' ? section.audioTracks?.[question.audioTrackId] : null
  );

  let timerState = $derived(
    session.remainingSeconds <= 60
      ? 'danger'
      : session.remainingSeconds <= 300
        ? 'warning'
        : 'normal'
  );

  // Countdown timer lifecycle (mount/unmount only — never re-run on timer ticks!)
  onMount(() => {
    warned5Min = session.remainingSeconds <= 300;
    warned1Min = session.remainingSeconds <= 60;

    const id = setInterval(() => {
      onTick?.();
    }, 1000);

    return () => {
      clearInterval(id);
      stopAudio(true);
    };
  });

  // Watch timer warning thresholds
  $effect(() => {
    const rem = session.remainingSeconds;
    if (rem === 300 && !warned5Min) {
      warned5Min = true;
      onNotify?.('Sisa waktu 5 menit untuk bagian ini!', 4000);
    } else if (rem === 60 && !warned1Min) {
      warned1Min = true;
      onNotify?.('Perhatian: Sisa waktu 1 menit terakhir!', 4500);
    }
  });

  // Keyboard shortcuts
  function handleKeydown(e) {
    if (showConfirmModal) {
      if (e.key === 'Escape') showConfirmModal = false;
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const k = e.key.toLowerCase();
    if (['a', 'b', 'c', 'd'].includes(k)) {
      e.preventDefault();
      onSelectAnswer?.(question.id, LETTERS.indexOf(k.toUpperCase()));
    } else if (k === 'f') {
      e.preventDefault();
      onToggleFlag?.(question.id, session.currentQuestionIndex + 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  }

  function handlePrev() {
    if (session.currentQuestionIndex > 0) {
      onJumpQuestion?.(session.currentQuestionIndex - 1);
    }
  }

  function handleNext() {
    if (!isLastQuestion) {
      onJumpQuestion?.(session.currentQuestionIndex + 1);
    } else {
      showConfirmModal = true;
    }
  }

  function confirmSubmit() {
    showConfirmModal = false;
    stopAudio(true);
    onFinishSection?.();
  }

  function getPromptParts(text) {
    return String(text || '').split(/_{4,}/g);
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="min-h-screen flex flex-col">
  <!-- Sticky Exam Topbar -->
  <header class="sticky top-0 z-40 h-16 bg-navy-950 text-white px-3.5 sm:px-5 flex items-center justify-between gap-3">
    <div class="flex items-center gap-3 min-w-0">
      <div class="hidden sm:block font-extrabold text-xs tracking-wider bg-white/12 px-2.5 py-1.5 rounded-md shrink-0">
        TOEFL ITP
      </div>
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-500/20 text-[#f6d594] shrink-0">
          {section.badge}
        </span>
        {#if isBeginner}
          <span class="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 shrink-0">
            Pemula
          </span>
        {:else if isPtesol}
          <span class="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-400/25 text-rose-200 shrink-0">
            PTESOL UPI
          </span>
        {:else if isPtesolPractice}
          <span class="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/25 text-amber-200 shrink-0">
            Practice PTESOL
          </span>
        {/if}
        <h2 class="hidden md:block text-sm font-bold truncate">{section.title}</h2>
      </div>
    </div>

    <!-- Section Stepper -->
    <div class="hidden xl:flex items-center gap-1.5" aria-label="Progres bagian ujian">
      {#each session.sectionIds as id, idx}
        {@const s = dataset.sections.find(item => item.id === id)}
        <span
          class="text-xs font-semibold px-3 py-1 rounded-full
            {idx < session.currentSectionPos
              ? 'text-emerald-300 bg-emerald-500/15'
              : idx === session.currentSectionPos
                ? 'text-white bg-navy-700 ring-1 ring-white/25'
                : 'text-slate-400 bg-white/5'}"
        >
          {idx + 1}. {s?.shortTitle}
        </span>
      {/each}
    </div>

    <div class="flex items-center gap-2 shrink-0">
      <!-- Countdown Timer -->
      <div
        role="timer"
        aria-live="off"
        class="inline-flex items-center gap-1.5 font-mono text-sm sm:text-base font-bold px-3 py-1.5 rounded-lg border
          {timerState === 'danger'
            ? 'bg-red-600/30 border-red-400 text-red-200 animate-pulse'
            : timerState === 'warning'
              ? 'bg-amber-600/25 border-amber-400 text-amber-200'
              : 'bg-white/12 border-white/15 text-white'}"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span>{formatTime(session.remainingSeconds)}</span>
      </div>

      <!-- Mobile Navigator Toggle -->
      <button
        type="button"
        onclick={() => (mobileNavOpen = true)}
        class="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-navy-950 text-xs font-bold cursor-pointer"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
        </svg>
        <span>Soal</span>
      </button>

      <button
        type="button"
        onclick={() => (showConfirmModal = true)}
        class="px-3.5 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
      >
        {isLastSection ? 'Selesai & Skor' : 'Selesai Bagian'}
      </button>
    </div>
  </header>

  <!-- Progress Bar -->
  <div class="sticky top-16 z-30 h-1 bg-slate-200 w-full">
    <div
      class="h-full bg-gradient-to-r from-navy-700 to-gold-500 transition-[width] duration-200"
      style="width: {progressPct}%"
    ></div>
  </div>

  <!-- Workspace Grid -->
  <div class="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_292px]">
    <!-- Main Stage -->
    <main
      class="min-w-0 {section.id === 'reading'
        ? 'p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start'
        : 'p-4 sm:p-7 flex justify-center items-start'}"
    >
      <!-- Reading Passage Split Pane -->
      {#if section.id === 'reading' && currentPassage}
        <aside
          aria-label="Teks bacaan"
          class="md:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs md:sticky md:top-22 md:max-h-[calc(100vh-110px)] overflow-y-auto"
        >
          <div class="flex items-center justify-between mb-3">
            <span class="text-[11px] font-bold uppercase tracking-wider text-gold-600 bg-gold-100 px-2.5 py-1 rounded-full">
              {currentPassage.category}
            </span>
            <div class="flex gap-1" aria-label="Ukuran teks">
              {#each [
                { id: 'sm', label: 'A-' },
                { id: 'md', label: 'A' },
                { id: 'lg', label: 'A+' }
              ] as sz}
                <button
                  type="button"
                  onclick={() => (readingSize = sz.id)}
                  class="px-2 py-0.5 rounded border text-xs font-bold cursor-pointer transition {readingSize === sz.id
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}"
                >
                  {sz.label}
                </button>
              {/each}
            </div>
          </div>

          <h3 class="font-serif text-xl sm:text-2xl font-semibold text-navy-950 leading-snug pb-3.5 mb-4 border-b border-slate-200">
            {currentPassage.title}
          </h3>

          <div
            class="font-serif text-slate-800 leading-[1.78] space-y-3.5 {readingSize === 'sm'
              ? 'text-sm'
              : readingSize === 'lg'
                ? 'text-lg'
                : 'text-base'}"
          >
            {#each currentPassage.paragraphs as para}
              {@const isRef = question.refParagraph === para.num}
              <p
                class="p-2.5 rounded-lg border-l-[3px] transition-colors {isRef
                  ? 'bg-amber-50/90 border-gold-500'
                  : 'border-transparent'}"
              >
                <span class="font-mono text-xs font-bold text-navy-700 bg-navy-100 px-1.5 py-0.5 rounded mr-1.5 align-baseline">
                  [{para.num}]
                </span>
                {para.text}
              </p>
            {/each}
          </div>
        </aside>
      {/if}

      <!-- Question Card -->
      <section class="w-full {section.id === 'reading' ? 'md:col-span-6' : 'max-w-3xl'}">
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-md">
          <!-- Card Header -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono text-xs sm:text-sm font-bold text-white bg-navy-900 px-3 py-1 rounded-lg">
                Soal {session.currentQuestionIndex + 1} / {section.questions.length}
              </span>
              <span class="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                {question.part} • {question.partLabel}
              </span>
            </div>

            <button
              type="button"
              onclick={() => onToggleFlag?.(question.id, session.currentQuestionIndex + 1)}
              aria-pressed={isFlagged}
              class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition cursor-pointer {isFlagged
                ? 'bg-amber-100 border-amber-500 text-amber-800'
                : 'bg-white border-slate-300 text-slate-600 hover:border-amber-500 hover:bg-amber-50 hover:text-amber-700'}"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill={isFlagged ? 'currentColor' : 'none'}
                stroke="currentColor"
                stroke-width="2.2"
              >
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                <line x1="4" y1="22" x2="4" y2="15" />
              </svg>
              <span>{isFlagged ? 'Ditandai Ragu-ragu' : 'Tandai Ragu-ragu'}</span>
            </button>
          </div>

          <!-- Listening Audio Player -->
          {#if section.id === 'listening' && currentTrack}
            <AudioPlayer
              trackId={question.audioTrackId}
              track={currentTrack}
              playsUsed={session.audioPlays[question.audioTrackId] || 0}
              maxPlays={section.maxPlays}
              unlimitedReplay={Boolean(section.unlimitedReplay)}
              allowTranscriptToggle={Boolean(section.allowTranscriptToggle)}
              onConsumePlay={onConsumeAudioPlay}
              {onNotify}
            />
          {/if}

          <!-- Prompt Area -->
          <div class="mb-5">
            {#if section.id === 'structure' && question.type === 'error' && Array.isArray(question.segments)}
              <p class="text-xs font-semibold text-slate-500 mb-2.5">
                {question.instruction || 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.'}
              </p>
              <div class="text-base sm:text-lg leading-[2.3] text-navy-950 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
                {#each question.segments as seg}
                  {#if seg.label}
                    {@const optIdx = LETTERS.indexOf(seg.label)}
                    {@const isSel = selectedAnswer === optIdx}
                    <button
                      type="button"
                      onclick={() => onSelectAnswer?.(question.id, optIdx)}
                      title="Pilih ({seg.label})"
                      class="inline-flex flex-col items-center align-top px-1 rounded cursor-pointer transition {isSel
                        ? 'bg-navy-100'
                        : 'hover:bg-navy-100/70'}"
                    >
                      <span class="border-b-2 font-semibold leading-snug {isSel ? 'border-gold-600 text-navy-900' : 'border-navy-800'}">
                        {seg.text}
                      </span>
                      <span
                        class="font-mono text-[11px] font-bold mt-0.5 leading-tight {isSel
                          ? 'bg-navy-900 text-white px-1.5 rounded'
                          : 'text-navy-700'}"
                      >
                        {seg.label}
                      </span>
                    </button>
                  {:else}
                    {seg.text}
                  {/if}
                {/each}
              </div>
            {:else}
              <p class="text-xs font-semibold text-slate-500 mb-2">
                {#if section.id === 'structure'}
                  Pilih jawaban yang paling tepat untuk melengkapi kalimat berikut.
                {:else if section.id === 'listening'}
                  Dengarkan audio lalu pilih jawaban yang paling tepat.
                {:else}
                  Jawab berdasarkan informasi dalam teks bacaan.
                {/if}
              </p>
              <p class="text-base sm:text-lg font-semibold text-navy-950 leading-relaxed">
                {#each getPromptParts(question.prompt) as part, idx}
                  {part}{#if idx < getPromptParts(question.prompt).length - 1}<span
                      class="inline-block min-w-24 border-b-2 border-navy-700 mx-1 align-baseline"
                      aria-label="bagian rumpang"
                    ></span>{/if}
                {/each}
              </p>
            {/if}
          </div>

          <!-- Options -->
          <div class="flex flex-col gap-2.5" role="radiogroup" aria-label="Pilihan jawaban">
            {#each question.options as optText, idx}
              {@const isSel = selectedAnswer === idx}
              <button
                type="button"
                role="radio"
                aria-checked={isSel}
                onclick={() => onSelectAnswer?.(question.id, idx)}
                class="w-full text-left flex items-start gap-3.5 px-4 py-3.5 rounded-xl border-2 transition cursor-pointer {isSel
                  ? 'border-navy-900 bg-navy-50 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-navy-700/60 hover:bg-navy-50/50'}"
              >
                <span
                  class="w-7 h-7 rounded-lg border font-mono text-xs font-bold grid place-items-center shrink-0 mt-0.5 {isSel
                    ? 'bg-navy-900 border-navy-900 text-white'
                    : 'bg-slate-50 border-slate-300 text-navy-800'}"
                >
                  {LETTERS[idx]}
                </span>
                <span class="text-sm sm:text-[15px] text-slate-900 leading-snug">{optText}</span>
              </button>
            {/each}
          </div>

          <!-- Footer Controls -->
          <div class="flex flex-wrap items-center justify-between gap-2.5 mt-6 pt-5 border-t border-slate-200">
            <button
              type="button"
              onclick={handlePrev}
              disabled={session.currentQuestionIndex === 0}
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed text-sm font-semibold text-slate-800 cursor-pointer transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onclick={() => onToggleFlag?.(question.id, session.currentQuestionIndex + 1)}
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-sm font-semibold transition cursor-pointer {isFlagged
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-white border-amber-300 text-amber-700 hover:bg-amber-50'}"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill={isFlagged ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2.2">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                <line x1="4" y1="22" x2="4" y2="15" />
              </svg>
              <span>{isFlagged ? 'Hapus Tanda Ragu' : 'Ragu-ragu'}</span>
            </button>

            <button
              type="button"
              onclick={handleNext}
              class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shadow-xs transition cursor-pointer"
            >
              <span>{isLastQuestion ? 'Selesaikan Bagian' : 'Selanjutnya'}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div class="hidden sm:flex justify-center gap-5 mt-3.5 text-xs text-slate-500">
            <span><kbd class="font-mono bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[11px] text-slate-800">A</kbd>–<kbd class="font-mono bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[11px] text-slate-800">D</kbd> Pilih jawaban</span>
            <span><kbd class="font-mono bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[11px] text-slate-800">F</kbd> Tandai ragu-ragu</span>
            <span><kbd class="font-mono bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[11px] text-slate-800">←</kbd> <kbd class="font-mono bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[11px] text-slate-800">→</kbd> Pindah soal</span>
          </div>
        </div>
      </section>
    </main>

    <!-- Navigator Sidebar / Drawer -->
    <NavigatorPanel
      {section}
      answers={session.answers}
      flags={session.flags}
      currentIndex={session.currentQuestionIndex}
      {isLastSection}
      mobileOpen={mobileNavOpen}
      onJump={onJumpQuestion}
      onSubmitSection={() => (showConfirmModal = true)}
      onCloseMobile={() => (mobileNavOpen = false)}
    />
  </div>
</div>

<!-- Confirmation Modal -->
{#if showConfirmModal}
  <div
    class="fixed inset-0 bg-navy-950/55 backdrop-blur-[2px] grid place-items-center z-50 p-5"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
  >
    <div class="w-full max-w-md bg-white rounded-2xl p-7 text-center shadow-2xl">
      <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-700 font-mono text-xl font-extrabold grid place-items-center mx-auto mb-3.5">
        !
      </div>
      <h3 id="modal-title" class="text-lg font-bold text-navy-950 mb-2">
        {isLastSection ? 'Selesaikan Tes & Hitung Skor?' : `Selesaikan ${section.badge}: ${section.shortTitle}?`}
      </h3>
      <p class="text-sm text-slate-600 mb-4">
        {#if unansweredCount > 0 || flaggedCount > 0}
          Anda tidak dapat kembali ke bagian ini setelah melanjutkan. Pastikan semua soal sudah diperiksa.
        {:else if isLastSection}
          Semua soal telah dijawab. Klik Ya untuk melihat laporan skor TOEFL ITP dan pembahasan lengkap.
        {:else}
          Semua soal pada bagian ini sudah dijawab. Siap melanjutkan ke bagian berikutnya?
        {/if}
      </p>

      <div class="flex justify-center flex-wrap gap-2 mb-6">
        <span class="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
          {answeredCount} Terjawab
        </span>
        {#if unansweredCount > 0}
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-red-100 text-red-700">
            {unansweredCount} Belum Dijawab
          </span>
        {/if}
        {#if flaggedCount > 0}
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-700">
            {flaggedCount} Ragu-ragu
          </span>
        {/if}
      </div>

      <div class="flex justify-center gap-2.5">
        <button
          type="button"
          onclick={() => (showConfirmModal = false)}
          class="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 cursor-pointer transition"
        >
          Periksa Kembali
        </button>
        <button
          type="button"
          onclick={confirmSubmit}
          class="px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer transition"
        >
          {isLastSection ? 'Ya, Lihat Skor' : 'Ya, Lanjutkan'}
        </button>
      </div>
    </div>
  </div>
{/if}
