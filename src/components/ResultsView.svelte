<script>
  import { getDataset } from '../lib/datasets.js';
  import { formatDateID, formatTime } from '../lib/storage.js';

  const LETTERS = ['A', 'B', 'C', 'D'];
  const CIRCUMFERENCE = 2 * Math.PI * 68;

  let { result, onRetakeHome } = $props();

  let sectionFilter = $state('all');
  let statusFilter = $state('all');
  let ringMounted = $state(false);

  $effect(() => {
    ringMounted = false;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ringMounted = true;
      });
    });
    return () => cancelAnimationFrame(raf);
  });

  let dataset = $derived(getDataset(result.difficulty || 'standard'));
  let isBeginner = $derived((result.difficulty || 'standard') === 'beginner');
  let isPtesol = $derived((result.difficulty || 'standard') === 'ptesol');
  let isPtesolPractice = $derived((result.difficulty || 'standard') === 'ptesol_practice');
  let isFull = $derived(result.mode === 'full');
  let singleSection = $derived(!isFull ? result.sections[result.sectionIds[0]] : null);

  let fillFraction = $derived.by(() => {
    if (isFull) {
      return Math.max(0.05, Math.min(1, (result.totalScore - 310) / (677 - 310)));
    }
    return Math.max(0.05, Math.min(1, (singleSection.scaled - 31) / (singleSection.maxScaled - 31)));
  });

  let ringOffset = $derived(ringMounted ? CIRCUMFERENCE * (1 - fillFraction) : CIRCUMFERENCE);
  let accuracy = $derived(
    result.totalQuestions ? Math.round((result.totalCorrect / result.totalQuestions) * 100) : 0
  );

  let reviewItems = $derived.by(() => {
    const list = [];
    for (const secId of result.sectionIds) {
      if (sectionFilter !== 'all' && sectionFilter !== secId) continue;
      const sec = dataset.sections.find(s => s.id === secId);
      if (!sec) continue;

      sec.questions.forEach((q, idx) => {
        const userAns = result.answers[q.id];
        const isCorrect = userAns === q.correct;
        const isFlagged = Boolean(result.flags[q.id]);

        if (statusFilter === 'correct' && !isCorrect) return;
        if (statusFilter === 'wrong' && isCorrect) return;
        if (statusFilter === 'flagged' && !isFlagged) return;

        list.push({
          sec,
          q,
          num: idx + 1,
          userAns,
          isCorrect,
          isFlagged,
          track: sec.id === 'listening' ? sec.audioTracks?.[q.audioTrackId] : null
        });
      });
    }
    return list;
  });
</script>

<div class="min-h-screen flex flex-col">
  <!-- Header -->
  <header class="no-print sticky top-0 z-40 bg-white/92 backdrop-blur border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-5 h-17 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 to-navy-700 text-white grid place-items-center">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
        <div>
          <span class="block font-extrabold text-base text-navy-900">
            TOEFL ITP<sup class="text-[0.65em] text-gold-600">®</sup> Prep
          </span>
          <span class="block text-xs text-slate-500 font-medium">Official-Style Score Report</span>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          onclick={() => window.print()}
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer transition"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          <span>Cetak / PDF</span>
        </button>
        <button
          type="button"
          onclick={onRetakeHome}
          class="px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold cursor-pointer transition"
        >
          Tes Baru
        </button>
      </div>
    </div>
  </header>

  <main class="max-w-6xl w-full mx-auto px-5 pt-7 pb-16 flex-1">
    <!-- Printable Score Report Card -->
    <section class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md print:shadow-none print:border-2 print:border-navy-900">
      <div class="print-exact bg-gradient-to-br from-navy-950 to-navy-800 text-white px-6 sm:px-8 py-7 flex flex-wrap items-center justify-between gap-5">
        <div>
          <span class="block text-[11px] font-bold tracking-widest text-[#f6d594] mb-1.5">
            {isPtesol
              ? 'PTESOL® UPI SIMULATION — SCORE REPORT'
              : isPtesolPractice
                ? 'PRACTICE PTESOL® UPI — SCORE REPORT'
                : isBeginner
                  ? 'TOEFL ITP® PRACTICE PEMULA — SCORE REPORT'
                  : 'TOEFL ITP® PRACTICE SCORE REPORT'}
          </span>
          <h1 class="font-serif text-3xl font-semibold mb-1">{result.candidateName}</h1>
          <p class="text-xs sm:text-sm text-slate-300">
            {result.modeLabel} • Selesai pada {formatDateID(result.completedAt)}
          </p>
        </div>

        <div class="bg-white/10 border border-[#f6d594]/45 rounded-xl px-5 py-3 text-center min-w-36">
          <span class="block font-mono text-2xl font-extrabold text-[#f6d594] leading-tight">
            {result.cefr.level}
          </span>
          <span class="block text-xs text-slate-200 mt-0.5">{result.cefr.badge}</span>
        </div>
      </div>

      <!-- Score Hero Grid -->
      <div class="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        <div class="lg:col-span-4 flex flex-col items-center text-center lg:border-r lg:border-slate-200 lg:pr-6 pb-6 lg:pb-0 border-b lg:border-b-0 border-slate-200">
          <div class="relative w-44 h-44 mb-3.5">
            <svg class="w-full h-full -rotate-90" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="68" fill="none" stroke="#e8eff8" stroke-width="12" />
              <circle
                cx="80"
                cy="80"
                r="68"
                fill="none"
                stroke="#0f2544"
                stroke-width="12"
                stroke-linecap="round"
                stroke-dasharray={CIRCUMFERENCE}
                stroke-dashoffset={ringOffset}
                class="transition-[stroke-dashoffset] duration-1000 ease-out"
              />
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-[11px] font-bold tracking-wider text-slate-500">
                {isFull ? 'SKOR TOTAL ITP' : `SKOR ${singleSection.shortTitle.toUpperCase()}`}
              </span>
              <strong class="font-mono text-4xl font-extrabold text-navy-950 my-0.5">
                {isFull ? result.totalScore : singleSection.scaled}
              </strong>
              <span class="text-[11px] text-slate-500">
                {isFull ? 'Skala 310 – 677' : `Skala 31–${singleSection.maxScaled} (Est. ${result.totalScore})`}
              </span>
            </div>
          </div>

          <h3 class="text-sm font-bold text-navy-900 mb-1">
            {result.cefr.level} — {result.cefr.title}
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed max-w-xs">{result.cefr.summary}</p>
        </div>

        <!-- Section Breakdown -->
        <div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {#each dataset.sections as sec}
            {@const sr = result.sections[sec.id]}
            {#if sr}
              {@const pct = Math.round((sr.correct / sr.total) * 100)}
              <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-bold text-navy-900">{sec.shortTitle}</span>
                  <span class="font-mono text-xs text-slate-500">{sr.correct}/{sr.total} ({pct}%)</span>
                </div>
                <div class="font-mono text-3xl font-extrabold text-navy-950 leading-none">
                  {sr.scaled} <small class="text-sm font-semibold text-slate-400">/ {sr.maxScaled}</small>
                </div>
                <div class="h-2 bg-slate-200 rounded-full overflow-hidden my-3">
                  <div
                    class="h-full bg-gradient-to-r from-navy-700 to-emerald-600 rounded-full"
                    style="width: {pct}%"
                  ></div>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">{sr.feedback}</p>
              </div>
            {:else}
              <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 opacity-55 flex flex-col">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-bold text-navy-900">{sec.shortTitle}</span>
                  <span class="text-xs text-slate-500">Tidak diujikan</span>
                </div>
                <div class="font-mono text-3xl font-extrabold text-slate-400 leading-none">—</div>
                <div class="h-2 bg-slate-200 rounded-full my-3"></div>
                <p class="text-xs text-slate-500">Pilih mode Full Test untuk menguji seluruh bagian TOEFL ITP.</p>
              </div>
            {/if}
          {/each}
        </div>
      </div>

      <!-- Summary Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 bg-slate-50 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div class="px-5 py-4">
          <span class="block text-xs text-slate-500">Total Jawaban Benar</span>
          <strong class="block font-mono text-base text-navy-950 mt-0.5">
            {result.totalCorrect} / {result.totalQuestions}
          </strong>
        </div>
        <div class="px-5 py-4">
          <span class="block text-xs text-slate-500">Akurasi Keseluruhan</span>
          <strong class="block font-mono text-base text-navy-950 mt-0.5">{accuracy}%</strong>
        </div>
        <div class="px-5 py-4">
          <span class="block text-xs text-slate-500">Soal Ditandai Ragu</span>
          <strong class="block font-mono text-base text-navy-950 mt-0.5">{result.totalFlagged} soal</strong>
        </div>
        <div class="px-5 py-4">
          <span class="block text-xs text-slate-500">Waktu Digunakan</span>
          <strong class="block font-mono text-base text-navy-950 mt-0.5">{formatTime(result.timeSpentSeconds)}</strong>
        </div>
      </div>
    </section>

    <!-- Detailed Answer Review -->
    <section class="no-print mt-10">
      <div class="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <h2 class="text-xl font-bold text-navy-950">Pembahasan &amp; Evaluasi Jawaban</h2>
          <p class="text-sm text-slate-600 mt-0.5">
            Tinjau setiap soal, kunci jawaban, transkrip listening, dan penjelasan gramatikal.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <div class="inline-flex bg-white border border-slate-200 rounded-lg p-1 gap-1" role="tablist">
            <button
              type="button"
              onclick={() => (sectionFilter = 'all')}
              class="px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer {sectionFilter === 'all'
                ? 'bg-navy-900 text-white'
                : 'text-slate-600 hover:text-navy-900'}"
            >
              Semua
            </button>
            {#each result.sectionIds as secId}
              {@const sec = dataset.sections.find(s => s.id === secId)}
              <button
                type="button"
                onclick={() => (sectionFilter = secId)}
                class="px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer {sectionFilter === secId
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:text-navy-900'}"
              >
                {sec?.shortTitle}
              </button>
            {/each}
          </div>

          <select
            bind:value={statusFilter}
            aria-label="Filter status jawaban"
            class="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
          >
            <option value="all">Semua Status</option>
            <option value="wrong">Hanya yang Salah / Kosong</option>
            <option value="correct">Hanya yang Benar</option>
            <option value="flagged">Ditandai Ragu-ragu</option>
          </select>
        </div>
      </div>

      <div class="flex flex-col gap-4">
        {#if reviewItems.length === 0}
          <div class="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
            Tidak ada soal yang cocok dengan filter yang dipilih.
          </div>
        {:else}
          {#each reviewItems as item}
            <article
              class="bg-white border border-slate-200 border-l-4 rounded-xl p-5 shadow-xs {item.isCorrect
                ? 'border-l-emerald-600'
                : 'border-l-red-600'}"
            >
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-navy-900 bg-navy-100 px-2.5 py-1 rounded-full">
                    {item.sec.shortTitle} #{item.num}
                  </span>
                  <span class="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-md">
                    {item.q.part} • {item.q.partLabel}
                  </span>
                </div>

                <div class="flex items-center gap-2">
                  {#if item.isFlagged}
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      Ditandai Ragu-ragu
                    </span>
                  {/if}
                  {#if item.isCorrect}
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                      Benar
                    </span>
                  {:else}
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-100 text-red-700">
                      {typeof item.userAns === 'number' ? 'Salah' : 'Tidak Dijawab'}
                    </span>
                  {/if}
                </div>
              </div>

              {#if item.track}
                <details class="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 mb-3 text-xs">
                  <summary class="font-bold text-navy-800 cursor-pointer">
                    Lihat Transkrip Audio ({item.track.title})
                  </summary>
                  <div class="mt-2.5 space-y-1 text-slate-600 leading-relaxed">
                    {#each item.track.lines as line}
                      <div><strong class="text-slate-800">{line.speaker}:</strong> {line.text}</div>
                    {/each}
                  </div>
                </details>
              {/if}

              {#if item.sec.id === 'structure' && item.q.type === 'error' && Array.isArray(item.q.segments)}
                <p class="text-sm sm:text-base font-semibold text-navy-950 mb-3 leading-relaxed">
                  {#each item.q.segments as seg}
                    {#if seg.label}
                      <u class="decoration-navy-700 underline-offset-4">
                        <strong>({seg.label})</strong> {seg.text}
                      </u>
                    {:else}
                      {seg.text}
                    {/if}
                  {/each}
                </p>
              {:else}
                <p class="text-sm sm:text-base font-semibold text-navy-950 mb-3">{item.q.prompt}</p>
              {/if}

              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3.5">
                {#each item.q.options as opt, optIdx}
                  {@const isKey = optIdx === item.q.correct}
                  {@const isWrongPick = optIdx === item.userAns && !isKey}
                  <div
                    class="px-3 py-2 rounded-lg border text-xs sm:text-sm {isKey
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold'
                      : isWrongPick
                        ? 'bg-red-50 border-red-500 text-red-800 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700'}"
                  >
                    <strong>{LETTERS[optIdx]}.</strong> {opt}
                    {#if isKey}
                      <span class="ml-1 text-emerald-700">✓ Kunci</span>
                    {:else if isWrongPick}
                      <span class="ml-1 text-red-700">✕ Jawaban Anda</span>
                    {/if}
                  </div>
                {/each}
              </div>

              <div class="bg-navy-50 rounded-lg px-4 py-3 text-xs sm:text-sm text-navy-900 leading-relaxed">
                <strong class="text-navy-950">Pembahasan:</strong> {item.q.explanation}
              </div>
            </article>
          {/each}
        {/if}
      </div>
    </section>
  </main>
</div>
