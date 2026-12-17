<script>
  import { getDataset } from '../lib/datasets.js';
  import { formatDateID, formatTime } from '../lib/storage.js';

  let {
    savedSession = null,
    history = [],
    onStart,
    onResume,
    onDiscardSession,
    onClearHistory
  } = $props();

  let candidateName = $state('');
  let selectedDifficulty = $state('standard'); // 'standard' | 'beginner'
  let selectedMode = $state('full');

  let activeDataset = $derived(getDataset(selectedDifficulty));
  let isBeginner = $derived(selectedDifficulty === 'beginner');

  let modes = $derived.by(() => {
    const secs = activeDataset.sections;
    const l = secs.find(s => s.id === 'listening');
    const s = secs.find(s => s.id === 'structure');
    const r = secs.find(s => s.id === 'reading');

    if (isBeginner) {
      return [
        {
          value: 'full',
          title: 'Full Practice Pemula',
          badge: 'Pemula',
          desc: `Semua 3 bagian (${activeDataset.meta.totalQuestions} soal • ${activeDataset.meta.totalDurationMinutes} menit • Audio ∞ + Transkrip)`
        },
        {
          value: 'listening',
          title: 'Latihan Section 1: Listening (Pemula)',
          desc: `${l.questions.length} soal dasar • ${Math.round(l.durationSeconds / 60)} menit • Audio diulang tanpa batas (∞)`
        },
        {
          value: 'structure',
          title: 'Latihan Section 2: Structure (Pemula)',
          desc: `${s.questions.length} soal tata bahasa dasar • ${Math.round(s.durationSeconds / 60)} menit`
        },
        {
          value: 'reading',
          title: 'Latihan Section 3: Reading (Pemula)',
          desc: `${r.questions.length} soal (2 teks singkat) • ${Math.round(r.durationSeconds / 60)} menit`
        }
      ];
    }

    return [
      {
        value: 'full',
        title: 'Full Test Simulation',
        badge: 'Rekomendasi',
        desc: `Semua 3 bagian berurutan (${activeDataset.meta.totalQuestions} soal • ${activeDataset.meta.totalDurationMinutes} menit • Skor 310–677)`
      },
      {
        value: 'listening',
        title: 'Latihan Section 1: Listening',
        desc: `${l.questions.length} soal (Part A, B, C) • ${Math.round(l.durationSeconds / 60)} menit • Audio 2x`
      },
      {
        value: 'structure',
        title: 'Latihan Section 2: Structure',
        desc: `${s.questions.length} soal (Completion & Error ID) • ${Math.round(s.durationSeconds / 60)} menit`
      },
      {
        value: 'reading',
        title: 'Latihan Section 3: Reading',
        desc: `${r.questions.length} soal (2 Teks Akademik) • ${Math.round(r.durationSeconds / 60)} menit`
      }
    ];
  });

  let resumeSummary = $derived.by(() => {
    if (!savedSession) return '';
    const ds = getDataset(savedSession.difficulty || 'standard');
    const secId = savedSession.sectionIds[savedSession.currentSectionPos];
    const sec = ds.sections.find(s => s.id === secId);
    const answered = Object.keys(savedSession.answers || {}).length;
    const lvl = savedSession.difficulty === 'beginner' ? 'Practice Pemula' : 'Standar ITP';
    return `${savedSession.candidateName} • ${lvl} • ${sec ? sec.title : 'Ujian'} • ${answered} soal terjawab • Sisa waktu ${formatTime(savedSession.remainingSeconds)}`;
  });

  function handleStart(e) {
    e.preventDefault();
    onStart({
      candidateName: candidateName.trim() || 'Peserta Simulasi',
      difficulty: selectedDifficulty,
      mode: selectedMode
    });
  }
</script>

<div class="min-h-screen flex flex-col">
  <!-- Header -->
  <header class="sticky top-0 z-40 bg-white/92 backdrop-blur border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-5 h-17 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 to-navy-700 text-white grid place-items-center shadow-sm">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
        <div>
          <span class="block font-extrabold text-base text-navy-900 tracking-tight">
            TOEFL ITP<sup class="text-[0.65em] text-gold-600">®</sup> Prep
          </span>
          <span class="block text-xs text-slate-500 font-medium">Institutional Testing Simulation</span>
        </div>
      </div>

      <div class="hidden sm:flex items-center gap-2">
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Mode Pemula &amp; Standar
        </span>
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-navy-50 text-navy-800 border border-navy-100">
          Skala 310 – 677
        </span>
      </div>
    </div>
  </header>

  <main class="max-w-6xl w-full mx-auto px-5 pt-8 pb-16 flex-1">
    <!-- Resume Banner -->
    {#if savedSession}
      <div class="mb-7 rounded-xl bg-navy-900 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-md">
        <div class="flex items-center gap-3.5">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/25 shrink-0"></span>
          <div>
            <strong class="block text-sm">Sesi tes belum selesai ditemukan</strong>
            <p class="text-xs sm:text-sm text-slate-300 mt-0.5">{resumeSummary}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            onclick={onResume}
            class="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gold-500 hover:bg-gold-600 text-white transition cursor-pointer"
          >
            Lanjutkan Tes
          </button>
          <button
            type="button"
            onclick={onDiscardSession}
            class="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            Hapus Sesi
          </button>
        </div>
      </div>
    {/if}

    <!-- Hero Grid -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-9 items-start">
      <div class="lg:col-span-7">
        <span class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border {isBeginner
          ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
          : 'text-gold-600 bg-gold-100 border-gold-200'}">
          {isBeginner ? 'Practice Pemula • Level Dasar A2–B1' : 'Simulasi Standar Akademik'}
        </span>

        <h1 class="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold text-navy-950 leading-[1.15] tracking-tight mb-4">
          {#if isBeginner}
            Latihan <span class="text-emerald-700">TOEFL Pemula</span> yang Lebih Mudah &amp; Ramah Dipelajari
          {:else}
            Ukur Kemampuan Bahasa Inggris Akademik dengan Simulasi <span class="text-navy-700">TOEFL ITP</span>
          {/if}
        </h1>

        <p class="text-slate-600 text-base leading-relaxed max-w-xl mb-7">
          {#if isBeginner}
            Dirancang khusus untuk pemula yang baru belajar TOEFL ITP. Soal lebih mudah dipahami, audio Listening dapat
            <strong class="text-slate-800">diputar ulang tanpa batas (∞)</strong> lengkap dengan tombol opsional transkrip,
            namun tetap dilengkapi <strong class="text-slate-800">timer, navigasi soal, tanda ragu-ragu, dan skor 310–677</strong>.
          {:else}
            Latihan lengkap mencakup <strong class="text-slate-800">Listening Comprehension</strong>,
            <strong class="text-slate-800">Structure &amp; Written Expression</strong>, dan
            <strong class="text-slate-800">Reading Comprehension</strong> dilengkapi timer hitung mundur,
            navigasi soal interaktif, penanda ragu-ragu, serta kalkulasi skor berskala resmi 310–677.
          {/if}
        </p>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3.5 text-center shadow-xs">
            <span class="block font-mono text-xl font-bold text-navy-900">3</span>
            <span class="block text-xs text-slate-500 font-medium mt-0.5">Bagian Ujian</span>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-3.5 text-center shadow-xs">
            <span class="block font-mono text-xl font-bold text-navy-900">{activeDataset.meta.totalQuestions}</span>
            <span class="block text-xs text-slate-500 font-medium mt-0.5">Total Soal</span>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-3.5 text-center shadow-xs">
            <span class="block font-mono text-xl font-bold text-navy-900">
              {activeDataset.meta.totalDurationMinutes}<small class="text-sm">m</small>
            </span>
            <span class="block text-xs text-slate-500 font-medium mt-0.5">Total Durasi</span>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-3.5 text-center shadow-xs">
            <span class="block font-mono text-xl font-bold {isBeginner ? 'text-emerald-700' : 'text-navy-900'}">
              {isBeginner ? '∞' : '2x'}
            </span>
            <span class="block text-xs text-slate-500 font-medium mt-0.5">Putar Audio</span>
          </div>
        </div>
      </div>

      <!-- Start Card -->
      <form onsubmit={handleStart} class="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-md">
        <div class="mb-4">
          <h2 class="text-lg font-bold text-navy-900">Mulai Simulasi Tes</h2>
          <p class="text-sm text-slate-500 mt-0.5">Pilih tingkat kesulitan, nama peserta, dan mode ujian.</p>
        </div>

        <!-- Difficulty / Level Switcher -->
        <div class="mb-4">
          <span class="block text-xs font-bold text-slate-800 mb-1.5">Tingkat Kesulitan</span>
          <div class="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!isBeginner}
              onclick={() => (selectedDifficulty = 'standard')}
              class="py-2.5 px-3 rounded-lg text-left transition cursor-pointer {!isBeginner
                ? 'bg-navy-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'}"
            >
              <strong class="block text-xs sm:text-sm">Standar ITP</strong>
              <span class="block text-[11px] {!isBeginner ? 'text-slate-300' : 'text-slate-500'}">
                45 soal • Audio 2x
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isBeginner}
              onclick={() => (selectedDifficulty = 'beginner')}
              class="py-2.5 px-3 rounded-lg text-left transition cursor-pointer {isBeginner
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-emerald-800'}"
            >
              <strong class="block text-xs sm:text-sm">Practice Pemula</strong>
              <span class="block text-[11px] {isBeginner ? 'text-emerald-100' : 'text-slate-500'}">
                Lebih mudah • Audio ∞
              </span>
            </button>
          </div>
        </div>

        <div class="mb-4">
          <label for="candidate-name" class="block text-xs font-bold text-slate-800 mb-1.5">
            Nama Peserta (untuk Laporan Skor)
          </label>
          <input
            id="candidate-name"
            type="text"
            bind:value={candidateName}
            maxlength="60"
            autocomplete="name"
            placeholder="Contoh: Budi Santoso"
            class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-navy-700 focus:ring-3 focus:ring-navy-700/15"
          />
        </div>

        <div class="mb-5">
          <span class="block text-xs font-bold text-slate-800 mb-2">Mode Ujian</span>
          <div class="flex flex-col gap-2" role="radiogroup" aria-label="Pilih mode ujian">
            {#each modes as m}
              <label
                class="flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition {selectedMode === m.value
                  ? (isBeginner ? 'border-emerald-700 bg-emerald-50/70' : 'border-navy-900 bg-navy-50')
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}"
              >
                <input
                  type="radio"
                  name="test-mode"
                  value={m.value}
                  bind:group={selectedMode}
                  class="mt-1 {isBeginner ? 'accent-emerald-700' : 'accent-navy-900'}"
                />
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <strong class="text-sm text-navy-900">{m.title}</strong>
                    {#if m.badge}
                      <span
                        class="text-[11px] font-bold px-2 py-0.5 rounded-full border {isBeginner
                          ? 'text-emerald-700 bg-emerald-100 border-emerald-200'
                          : 'text-gold-600 bg-gold-100 border-gold-200'}"
                      >
                        {m.badge}
                      </span>
                    {/if}
                  </div>
                  <span class="block text-xs text-slate-500 mt-0.5">{m.desc}</span>
                </div>
              </label>
            {/each}
          </div>
        </div>

        <button
          type="submit"
          class="w-full py-3 px-5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer {isBeginner
            ? 'bg-emerald-700 hover:bg-emerald-800'
            : 'bg-navy-900 hover:bg-navy-800'}"
        >
          <span>{isBeginner ? 'Mulai Practice Pemula' : 'Mulai Tes Sekarang'}</span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
        <p class="text-center text-xs text-slate-500 mt-3">
          Progres tersimpan otomatis di browser Anda jika halaman dimuat ulang.
        </p>
      </form>
    </section>

    <!-- Section Structure Overview -->
    <section class="mt-14">
      <div class="mb-5">
        <h2 class="text-xl font-bold text-navy-950">
          Struktur Ujian — {activeDataset.label}
        </h2>
        <p class="text-sm text-slate-600 mt-0.5">
          {#if isBeginner}
            Soal disusun khusus untuk pemula dengan durasi lebih ringkas, audio bisa diulang tanpa batas, dan tetap menggunakan timer serta skala skor TOEFL ITP.
          {:else}
            Setiap bagian memiliki batas waktu tersendiri dan dikonversi ke skala penilaian standar TOEFL ITP.
          {/if}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {#each activeDataset.sections as sec}
          <article class="bg-white border border-slate-200 rounded-xl p-5 flex flex-col shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <span
                class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full {isBeginner
                  ? 'text-emerald-800 bg-emerald-100'
                  : 'text-navy-900 bg-navy-100'}"
              >
                {sec.badge}
              </span>
              <span class="font-mono text-xs font-semibold text-slate-500">
                {Math.round(sec.durationSeconds / 60)} Menit
              </span>
            </div>
            <h3 class="text-base font-bold text-navy-950 mb-2">{sec.title}</h3>
            <p class="text-sm text-slate-600 flex-1 mb-4">{sec.directions.intro}</p>
            <div class="flex items-center justify-between pt-3 border-t border-slate-200 text-xs font-semibold text-navy-800">
              <span>{sec.questions.length} Soal</span>
              <span>
                {sec.unlimitedReplay ? 'Audio ∞ • ' : ''}Skala {sec.scaledRange}
              </span>
            </div>
          </article>
        {/each}
      </div>
    </section>

    <!-- History Table -->
    {#if history.length > 0}
      <section class="mt-12">
        <div class="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 class="text-xl font-bold text-navy-950">Riwayat Hasil Tes</h2>
            <p class="text-sm text-slate-600">Tersimpan secara lokal di browser Anda.</p>
          </div>
          <button
            type="button"
            onclick={onClearHistory}
            class="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200/70 transition cursor-pointer"
          >
            Hapus Riwayat
          </button>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs">
          <table class="w-full text-sm text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th class="py-3 px-4">Tanggal</th>
                <th class="py-3 px-4">Peserta</th>
                <th class="py-3 px-4">Mode</th>
                <th class="py-3 px-4">Listening</th>
                <th class="py-3 px-4">Structure</th>
                <th class="py-3 px-4">Reading</th>
                <th class="py-3 px-4">Skor Total</th>
                <th class="py-3 px-4">CEFR</th>
              </tr>
            </thead>
            <tbody>
              {#each history as item}
                <tr class="border-b border-slate-100 last:border-none">
                  <td class="py-3 px-4 text-slate-600 whitespace-nowrap">{formatDateID(item.completedAt)}</td>
                  <td class="py-3 px-4 font-semibold text-navy-950">{item.candidateName}</td>
                  <td class="py-3 px-4 text-slate-600">
                    <span class="inline-flex items-center gap-1.5">
                      <span>{item.modeLabel}</span>
                    </span>
                  </td>
                  <td class="py-3 px-4 font-mono">{item.sections.listening ? item.sections.listening.scaled : '—'}</td>
                  <td class="py-3 px-4 font-mono">{item.sections.structure ? item.sections.structure.scaled : '—'}</td>
                  <td class="py-3 px-4 font-mono">{item.sections.reading ? item.sections.reading.scaled : '—'}</td>
                  <td class="py-3 px-4">
                    <span class="font-mono font-bold text-navy-900 bg-navy-50 px-2.5 py-0.5 rounded-md">
                      {item.displayScore}
                    </span>
                  </td>
                  <td class="py-3 px-4 font-bold text-navy-900">{item.cefrLevel}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </section>
    {/if}
  </main>

  <footer class="bg-white border-t border-slate-200 py-4 text-xs text-slate-500">
    <div class="max-w-6xl mx-auto px-5 flex flex-wrap justify-between gap-2">
      <span>TOEFL ITP® Practice Simulation — Built with Vite + Svelte + Tailwind</span>
      <span>Skala konversi mengacu pada rentang standar TOEFL ITP 310–677</span>
    </div>
  </footer>
</div>
