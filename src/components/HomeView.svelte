<script>
  import { getDataset } from '../lib/datasets.js';
  import { formatDateID, formatTime } from '../lib/storage.js';

  let {
    savedSessions = { standard: null, beginner: null, ptesol: null, ptesol_practice: null },
    history = [],
    onStart,
    onResume,
    onDiscardSession,
    onClearHistory
  } = $props();

  let candidateName = $state('');
  let selectedDifficulty = $state('standard'); // 'standard' | 'beginner' | 'ptesol' | 'ptesol_practice'
  let selectedMode = $state('full');

  let activeDataset = $derived(getDataset(selectedDifficulty));
  let isBeginner = $derived(selectedDifficulty === 'beginner');
  let isPtesol = $derived(selectedDifficulty === 'ptesol');
  let isPtesolPractice = $derived(selectedDifficulty === 'ptesol_practice');
  let activeSavedSession = $derived(savedSessions?.[selectedDifficulty] || null);

  let audioLimitLabel = $derived(isBeginner || isPtesolPractice ? '∞' : isPtesol ? '1x' : '2x');

  const difficultyTabs = [
    {
      id: 'standard',
      title: 'Standar ITP',
      sub: '45 soal • Audio 2x'
    },
    {
      id: 'beginner',
      title: 'Practice Pemula',
      sub: '30 soal • Audio ∞'
    },
    {
      id: 'ptesol',
      title: 'PTESOL UPI',
      sub: '45 soal • Audio 1x'
    },
    {
      id: 'ptesol_practice',
      title: 'Practice PTESOL',
      sub: '30 soal • Audio ∞'
    }
  ];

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

    if (isPtesol) {
      return [
        {
          value: 'full',
          title: 'Full Test PTESOL UPI',
          badge: 'Simulasi Asli',
          desc: `Semua 3 bagian berurutan (${activeDataset.meta.totalQuestions} soal • ${activeDataset.meta.totalDurationMinutes} menit • Audio 1x • Skor 310–677)`
        },
        {
          value: 'listening',
          title: 'Latihan Section 1: Listening (PTESOL)',
          desc: `${l.questions.length} soal kampus & kuliah • ${Math.round(l.durationSeconds / 60)} menit • Audio maks. 1x tanpa transkrip`
        },
        {
          value: 'structure',
          title: 'Latihan Section 2: Structure (PTESOL)',
          desc: `${s.questions.length} soal akademik (Completion & Error ID) • ${Math.round(s.durationSeconds / 60)} menit`
        },
        {
          value: 'reading',
          title: 'Latihan Section 3: Reading (PTESOL)',
          desc: `${r.questions.length} soal (2 teks akademik kampus) • ${Math.round(r.durationSeconds / 60)} menit`
        }
      ];
    }

    if (isPtesolPractice) {
      return [
        {
          value: 'full',
          title: 'Full Practice PTESOL',
          badge: 'Latihan UPI',
          desc: `Semua 3 bagian (${activeDataset.meta.totalQuestions} soal • ${activeDataset.meta.totalDurationMinutes} menit • Audio ∞ + Transkrip)`
        },
        {
          value: 'listening',
          title: 'Latihan Section 1: Listening (Practice PTESOL)',
          desc: `${l.questions.length} soal kampus UPI • ${Math.round(l.durationSeconds / 60)} menit • Audio tanpa batas (∞) + Transkrip`
        },
        {
          value: 'structure',
          title: 'Latihan Section 2: Structure (Practice PTESOL)',
          desc: `${s.questions.length} soal grammar inti PTESOL • ${Math.round(s.durationSeconds / 60)} menit`
        },
        {
          value: 'reading',
          title: 'Latihan Section 3: Reading (Practice PTESOL)',
          desc: `${r.questions.length} soal (2 teks kampus & Bandung) • ${Math.round(r.durationSeconds / 60)} menit`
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
    if (!activeSavedSession) return '';
    const diff = activeSavedSession.difficulty || 'standard';
    const ds = getDataset(diff);
    const secId = activeSavedSession.sectionIds[activeSavedSession.currentSectionPos];
    const sec = ds.sections.find(s => s.id === secId);
    const answered = Object.keys(activeSavedSession.answers || {}).length;
    return `${activeSavedSession.candidateName} • ${ds.label} • ${sec ? sec.title : 'Ujian'} • ${answered} soal terjawab • Sisa waktu ${formatTime(activeSavedSession.remainingSeconds)}`;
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
          <span class="block text-xs text-slate-500 font-medium">Institutional &amp; PTESOL UPI Simulation</span>
        </div>
      </div>

      <div class="hidden sm:flex items-center gap-2">
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
          ITP &amp; PTESOL UPI
        </span>
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-navy-50 text-navy-800 border border-navy-100">
          Skala 310 – 677
        </span>
      </div>
    </div>
  </header>

  <main class="max-w-6xl w-full mx-auto px-5 pt-8 pb-16 flex-1">
    <!-- Resume Banner (per selected mode — isolated localStorage) -->
    {#if activeSavedSession}
      <div
        class="mb-7 rounded-xl text-white px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-md {isPtesol
          ? 'bg-rose-950'
          : isPtesolPractice
            ? 'bg-amber-900'
            : isBeginner
              ? 'bg-emerald-900'
              : 'bg-navy-900'}"
      >
        <div class="flex items-center gap-3.5">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/25 shrink-0"></span>
          <div>
            <strong class="block text-sm">Sesi {activeDataset.label} belum selesai ditemukan</strong>
            <p class="text-xs sm:text-sm text-slate-300 mt-0.5">{resumeSummary}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            onclick={() => onResume(selectedDifficulty)}
            class="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gold-500 hover:bg-gold-600 text-white transition cursor-pointer"
          >
            Lanjutkan Tes
          </button>
          <button
            type="button"
            onclick={() => onDiscardSession(selectedDifficulty)}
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
        <span
          class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border {isPtesol
            ? 'text-rose-800 bg-rose-50 border-rose-200'
            : isPtesolPractice
              ? 'text-amber-800 bg-amber-50 border-amber-200'
              : isBeginner
                ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                : 'text-gold-600 bg-gold-100 border-gold-200'}"
        >
          {#if isPtesol}
            Simulasi PTESOL UPI • Balai Bahasa
          {:else if isPtesolPractice}
            Practice PTESOL UPI • Mode Latihan Persiapan
          {:else if isBeginner}
            Practice Pemula • Level Dasar A2–B1
          {:else}
            Simulasi Standar Akademik
          {/if}
        </span>

        <h1 class="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold text-navy-950 leading-[1.15] tracking-tight mb-4">
          {#if isPtesol}
            Simulasi Tes <span class="text-rose-800">PTESOL UPI</span> Bernuansa Akademik Kampus
          {:else if isPtesolPractice}
            Latihan Persiapan <span class="text-amber-700">Practice PTESOL</span> yang Lebih Fleksibel
          {:else if isBeginner}
            Latihan <span class="text-emerald-700">TOEFL Pemula</span> yang Lebih Mudah &amp; Ramah Dipelajari
          {:else}
            Ukur Kemampuan Bahasa Inggris Akademik dengan Simulasi <span class="text-navy-700">TOEFL ITP</span>
          {/if}
        </h1>

        <p class="text-slate-600 text-base leading-relaxed max-w-xl mb-7">
          {#if isPtesol}
            Simulasi <strong class="text-slate-800">Proficiency Test of English to Speakers of Other Languages (PTESOL)</strong>
            khas lingkungan Universitas Pendidikan Indonesia. Menguji <strong class="text-slate-800">Listening (maksimal 1x putar tanpa transkrip)</strong>,
            <strong class="text-slate-800">Structure &amp; Written Expression</strong>, dan <strong class="text-slate-800">Reading akademik</strong>
            dengan timer resmi, navigasi soal, tanda ragu-ragu, serta konversi skor skala 310–677.
          {:else if isPtesolPractice}
            Mode latihan bertahap sebelum mengambil simulasi penuh PTESOL UPI. Menyajikan 30 soal kampus &amp; tata bahasa inti PTESOL dengan
            <strong class="text-slate-800">audio yang dapat diulang tanpa batas (∞)</strong> serta tombol opsional <strong class="text-slate-800">Lihat Transkrip</strong>,
            tetap dilengkapi timer, navigasi soal, tanda ragu-ragu, dan skor 310–677.
          {:else if isBeginner}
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
            <span
              class="block font-mono text-xl font-bold {isPtesol
                ? 'text-rose-800'
                : isPtesolPractice
                  ? 'text-amber-700'
                  : isBeginner
                    ? 'text-emerald-700'
                    : 'text-navy-900'}"
            >
              {audioLimitLabel}
            </span>
            <span class="block text-xs text-slate-500 font-medium mt-0.5">Putar Audio</span>
          </div>
        </div>
      </div>

      <!-- Start Card -->
      <form onsubmit={handleStart} class="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-md">
        <div class="mb-4">
          <h2 class="text-lg font-bold text-navy-900">Mulai Simulasi Tes</h2>
          <p class="text-sm text-slate-500 mt-0.5">Pilih jenis tes, nama peserta, dan mode pengerjaan.</p>
        </div>

        <!-- 4-Option Difficulty / Test Mode Switcher (Clean 2x2 Grid) -->
        <div class="mb-4">
          <span class="block text-xs font-bold text-slate-800 mb-1.5">Tingkat Kesulitan / Mode Tes</span>
          <div class="grid grid-cols-2 gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200" role="tablist">
            {#each difficultyTabs as tab}
              {@const isSelected = selectedDifficulty === tab.id}
              {@const hasSaved = Boolean(savedSessions?.[tab.id])}
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onclick={() => (selectedDifficulty = tab.id)}
                class="relative py-2.5 px-3 rounded-lg text-left transition cursor-pointer {isSelected
                  ? (tab.id === 'ptesol'
                    ? 'bg-rose-900 text-white shadow-xs'
                    : tab.id === 'ptesol_practice'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : tab.id === 'beginner'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-navy-900 text-white shadow-xs')
                  : 'text-slate-600 hover:text-navy-900 hover:bg-white/80'}"
              >
                <div class="flex items-center justify-between gap-1">
                  <strong class="block text-xs sm:text-[13px] leading-tight">{tab.title}</strong>
                  {#if hasSaved}
                    <span
                      title="Ada sesi tersimpan"
                      class="w-2 h-2 rounded-full shrink-0 {isSelected ? 'bg-amber-300' : 'bg-emerald-500'}"
                    ></span>
                  {/if}
                </div>
                <span
                  class="block text-[11px] mt-0.5 leading-tight {isSelected
                    ? (tab.id === 'ptesol'
                      ? 'text-rose-100'
                      : tab.id === 'ptesol_practice'
                        ? 'text-amber-100'
                        : tab.id === 'beginner'
                          ? 'text-emerald-100'
                          : 'text-slate-300')
                    : 'text-slate-500'}"
                >
                  {tab.sub}
                </span>
              </button>
            {/each}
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
                  ? (isPtesol
                    ? 'border-rose-800 bg-rose-50/70'
                    : isPtesolPractice
                      ? 'border-amber-700 bg-amber-50/70'
                      : isBeginner
                        ? 'border-emerald-700 bg-emerald-50/70'
                        : 'border-navy-900 bg-navy-50')
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}"
              >
                <input
                  type="radio"
                  name="test-mode"
                  value={m.value}
                  bind:group={selectedMode}
                  class="mt-1 {isPtesol ? 'accent-rose-800' : isPtesolPractice ? 'accent-amber-700' : isBeginner ? 'accent-emerald-700' : 'accent-navy-900'}"
                />
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <strong class="text-sm text-navy-900">{m.title}</strong>
                    {#if m.badge}
                      <span
                        class="text-[11px] font-bold px-2 py-0.5 rounded-full border shrink-0 {isPtesol
                          ? 'text-rose-800 bg-rose-100 border-rose-200'
                          : isPtesolPractice
                            ? 'text-amber-800 bg-amber-100 border-amber-200'
                            : isBeginner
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
          class="w-full py-3 px-5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer {isPtesol
            ? 'bg-rose-900 hover:bg-rose-800'
            : isPtesolPractice
              ? 'bg-amber-700 hover:bg-amber-800'
              : isBeginner
                ? 'bg-emerald-700 hover:bg-emerald-800'
                : 'bg-navy-900 hover:bg-navy-800'}"
        >
          <span>
            {#if isPtesol}
              Mulai Simulasi PTESOL UPI
            {:else if isPtesolPractice}
              Mulai Practice PTESOL
            {:else if isBeginner}
              Mulai Practice Pemula
            {:else}
              Mulai Tes Sekarang
            {/if}
          </span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
        <p class="text-center text-xs text-slate-500 mt-3">
          Progres tersimpan otomatis terpisah per mode di browser Anda.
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
          {#if isPtesol}
            Format 3 bagian simulasi PTESOL UPI: audio Listening maksimal 1x putar tanpa transkrip, Structure akademik, dan Reading bernuansa kampus &amp; pendidikan.
          {:else if isPtesolPractice}
            Latihan persiapan PTESOL UPI dengan 30 soal ringkas bernuansa kampus, audio bisa diulang tanpa batas (∞) plus transkrip bantuan, dan tetap berskala 310–677.
          {:else if isBeginner}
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
                class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full {isPtesol
                  ? 'text-rose-800 bg-rose-100'
                  : isPtesolPractice
                    ? 'text-amber-800 bg-amber-100'
                    : isBeginner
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
                {#if sec.id === 'listening'}
                  {sec.unlimitedReplay ? 'Audio ∞ • ' : sec.maxPlays === 1 ? 'Audio 1x • ' : 'Audio 2x • '}
                {/if}Skala {sec.scaledRange}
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
      <span>TOEFL ITP® &amp; PTESOL UPI Practice Simulation — Built with Vite + Svelte + Tailwind</span>
      <span>Skala konversi mengacu pada rentang standar 310–677</span>
    </div>
  </footer>
</div>
