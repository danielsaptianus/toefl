<script>
  let {
    section,
    answers = {},
    flags = {},
    currentIndex = 0,
    isLastSection = false,
    mobileOpen = false,
    onJump,
    onSubmitSection,
    onCloseMobile
  } = $props();

  let filter = $state('all');

  let stats = $derived.by(() => {
    let answered = 0;
    let flagged = 0;
    for (const q of section.questions) {
      if (typeof answers[q.id] === 'number') answered++;
      if (flags[q.id]) flagged++;
    }
    return {
      answered,
      flagged,
      unanswered: section.questions.length - answered
    };
  });

  let filteredItems = $derived.by(() => {
    return section.questions
      .map((q, idx) => ({
        q,
        idx,
        answered: typeof answers[q.id] === 'number',
        flagged: Boolean(flags[q.id])
      }))
      .filter(item => {
        if (filter === 'unanswered') return !item.answered;
        if (filter === 'flagged') return item.flagged;
        return true;
      });
  });

  function jumpTo(idx) {
    onJump?.(idx);
    onCloseMobile?.();
  }
</script>

{#if mobileOpen}
  <button
    type="button"
    aria-label="Tutup panel navigasi"
    onclick={onCloseMobile}
    class="fixed inset-0 bg-navy-950/50 z-40 lg:hidden cursor-default"
  ></button>
{/if}

<aside
  aria-label="Navigasi nomor soal"
  class="bg-white border-l border-slate-200 p-4 flex flex-col gap-4
         fixed top-0 right-0 bottom-0 w-76 max-w-[88vw] z-50 transition-transform duration-200 shadow-xl
         lg:static lg:translate-x-0 lg:w-auto lg:h-[calc(100vh-68px)] lg:sticky lg:top-[68px] lg:shadow-none lg:z-10 overflow-y-auto
         {mobileOpen ? 'translate-x-0' : 'translate-x-full'}"
>
  <div class="flex items-start justify-between">
    <div>
      <h3 class="text-sm font-bold text-navy-950">Navigasi Soal</h3>
      <span class="text-xs text-slate-500">{section.title}</span>
    </div>
    <button
      type="button"
      onclick={onCloseMobile}
      aria-label="Tutup navigasi"
      class="lg:hidden w-8 h-8 rounded-lg bg-slate-100 text-slate-600 text-lg grid place-items-center cursor-pointer"
    >
      &times;
    </button>
  </div>

  <!-- Summary Counters -->
  <div class="grid grid-cols-3 gap-2">
    <div class="rounded-lg p-2 text-center bg-emerald-50 border border-emerald-200 text-emerald-700">
      <strong class="block font-mono text-base leading-tight">{stats.answered}</strong>
      <span class="block text-[11px] font-semibold">Dijawab</span>
    </div>
    <div class="rounded-lg p-2 text-center bg-amber-50 border border-amber-200 text-amber-700">
      <strong class="block font-mono text-base leading-tight">{stats.flagged}</strong>
      <span class="block text-[11px] font-semibold">Ragu</span>
    </div>
    <div class="rounded-lg p-2 text-center bg-slate-50 border border-slate-200 text-slate-600">
      <strong class="block font-mono text-base leading-tight">{stats.unanswered}</strong>
      <span class="block text-[11px] font-semibold">Kosong</span>
    </div>
  </div>

  <!-- Filter Pills -->
  <div class="grid grid-cols-3 bg-slate-100 p-1 rounded-lg border border-slate-200 gap-1" role="tablist">
    {#each [
      { id: 'all', label: 'Semua' },
      { id: 'unanswered', label: 'Kosong' },
      { id: 'flagged', label: 'Ragu-ragu' }
    ] as tab}
      <button
        type="button"
        role="tab"
        aria-selected={filter === tab.id}
        onclick={() => (filter = tab.id)}
        class="py-1.5 px-1 rounded-md text-xs font-semibold transition cursor-pointer {filter === tab.id
          ? 'bg-white text-navy-900 shadow-xs'
          : 'text-slate-600 hover:text-navy-900'}"
      >
        {tab.label}
      </button>
    {/each}
  </div>

  <!-- Question Grid -->
  {#if filteredItems.length > 0}
    <div class="grid grid-cols-5 gap-2">
      {#each filteredItems as item}
        {@const isCurrent = item.idx === currentIndex}
        <button
          type="button"
          onclick={() => jumpTo(item.idx)}
          aria-label="Soal {item.idx + 1}{item.answered ? ', terjawab' : ', belum dijawab'}{item.flagged ? ', ragu-ragu' : ''}"
          class="relative h-10 rounded-lg border-[1.5px] font-mono text-sm font-bold transition cursor-pointer hover:-translate-y-0.5
            {isCurrent ? 'ring-2 ring-navy-900 border-navy-900' : ''}
            {item.answered && item.flagged
              ? 'bg-gradient-to-br from-emerald-100 via-emerald-100 to-amber-100 border-amber-500 text-navy-950'
              : item.flagged
                ? 'bg-amber-50 border-amber-500 text-amber-700'
                : item.answered
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-700'
                  : 'bg-white border-slate-300 text-slate-800 hover:border-navy-700'}"
        >
          {item.idx + 1}
          {#if item.flagged}
            <span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-600"></span>
          {/if}
        </button>
      {/each}
    </div>
  {:else}
    <div class="text-center text-xs text-slate-500 py-5 px-3 bg-slate-50 rounded-lg">
      Tidak ada soal pada filter ini.
    </div>
  {/if}

  <!-- Legend -->
  <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-200">
    <span class="flex items-center gap-1.5">
      <i class="w-2.5 h-2.5 rounded-[3px] bg-white border-2 border-navy-900 inline-block"></i> Aktif
    </span>
    <span class="flex items-center gap-1.5">
      <i class="w-2.5 h-2.5 rounded-[3px] bg-emerald-600 inline-block"></i> Terjawab
    </span>
    <span class="flex items-center gap-1.5">
      <i class="w-2.5 h-2.5 rounded-[3px] bg-amber-500 inline-block"></i> Ragu-ragu
    </span>
    <span class="flex items-center gap-1.5">
      <i class="w-2.5 h-2.5 rounded-[3px] bg-white border border-slate-400 inline-block"></i> Kosong
    </span>
  </div>

  <div class="mt-auto pt-2">
    <button
      type="button"
      onclick={() => {
        onCloseMobile?.();
        onSubmitSection?.();
      }}
      class="w-full py-2.5 px-4 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shadow-xs transition cursor-pointer"
    >
      {isLastSection ? 'Selesaikan Tes & Lihat Skor' : 'Lanjut ke Bagian Berikutnya'}
    </button>
  </div>
</aside>
