<script>
  import { getDataset } from './lib/datasets.js';
  import {
    calculateTotalScore,
    getCEFRLevel,
    getSectionFeedback,
    getSectionScaledScore
  } from './lib/scoring.js';
  import {
    clearActiveSession,
    clearHistoryStorage,
    loadActiveSession,
    loadAllActiveSessions,
    loadHistory,
    saveActiveSession,
    saveResultToHistory
  } from './lib/storage.js';
  import { stopAudio } from './lib/audio.js';
  import HomeView from './components/HomeView.svelte';
  import DirectionsView from './components/DirectionsView.svelte';
  import ExamView from './components/ExamView.svelte';
  import ResultsView from './components/ResultsView.svelte';

  let currentView = $state('home'); // 'home' | 'directions' | 'exam' | 'results'
  let session = $state(null);
  let savedSessions = $state(loadAllActiveSessions());
  let history = $state(loadHistory());
  let currentResult = $state(null);

  let toastMsg = $state('');
  let toastTimer = null;

  function showToast(msg, duration = 2800) {
    clearTimeout(toastTimer);
    toastMsg = msg;
    toastTimer = setTimeout(() => {
      toastMsg = '';
    }, duration);
  }

  function getSection(difficulty, sectionId) {
    const ds = getDataset(difficulty);
    return ds.sections.find(s => s.id === sectionId);
  }

  let activeSection = $derived(
    session ? getSection(session.difficulty || 'standard', session.sectionIds[session.currentSectionPos]) : null
  );

  function handleStart({ candidateName, mode, difficulty = 'standard' }) {
    const sectionIds = mode === 'full' ? ['listening', 'structure', 'reading'] : [mode];
    const firstSec = getSection(difficulty, sectionIds[0]);

    session = {
      id: 'sess_' + Date.now(),
      candidateName,
      difficulty,
      mode,
      sectionIds,
      currentSectionPos: 0,
      currentQuestionIndex: 0,
      remainingSeconds: firstSec.durationSeconds,
      timeSpentSeconds: 0,
      answers: {},
      flags: {},
      audioPlays: {},
      phase: 'directions',
      startedAt: new Date().toISOString()
    };

    saveActiveSession(session);
    savedSessions = loadAllActiveSessions();
    currentView = 'directions';
    window.scrollTo({ top: 0 });
  }

  function handleResume(difficulty = 'standard') {
    const loaded = loadActiveSession(difficulty);
    if (!loaded) return;
    session = loaded;
    currentView = session.phase === 'exam' ? 'exam' : 'directions';
    window.scrollTo({ top: 0 });
  }

  function handleDiscardSession(difficulty = 'standard') {
    clearActiveSession(difficulty);
    savedSessions = loadAllActiveSessions();
    showToast('Sesi tes sebelumnya dihapus.');
  }

  function handleClearHistory() {
    clearHistoryStorage();
    history = [];
    showToast('Riwayat tes berhasil dibersihkan.');
  }

  function handleBeginSection() {
    if (!session || !activeSection) return;
    stopAudio(true);
    session.phase = 'exam';
    if (typeof session.remainingSeconds !== 'number' || session.remainingSeconds <= 0) {
      session.remainingSeconds = activeSection.durationSeconds;
    }
    saveActiveSession(session);
    currentView = 'exam';
    window.scrollTo({ top: 0 });
  }

  function handleSelectAnswer(questionId, optionIndex) {
    if (!session) return;
    session.answers = { ...session.answers, [questionId]: optionIndex };
    saveActiveSession(session);
  }

  function handleToggleFlag(questionId, displayNum) {
    if (!session) return;
    const nextFlags = { ...session.flags };
    if (nextFlags[questionId]) {
      delete nextFlags[questionId];
      showToast(`Tanda ragu-ragu dihapus pada Soal ${displayNum}`, 1700);
    } else {
      nextFlags[questionId] = true;
      showToast(`Soal ${displayNum} ditandai ragu-ragu`, 1700);
    }
    session.flags = nextFlags;
    saveActiveSession(session);
  }

  function handleJumpQuestion(index) {
    if (!session) return;
    session.currentQuestionIndex = index;
    saveActiveSession(session);
  }

  function handleConsumeAudioPlay(trackId) {
    if (!session) return;
    const count = (session.audioPlays[trackId] || 0) + 1;
    session.audioPlays = { ...session.audioPlays, [trackId]: count };
    saveActiveSession(session);
  }

  function handleTick() {
    if (!session || currentView !== 'exam') return;
    session.remainingSeconds = Math.max(0, session.remainingSeconds - 1);
    session.timeSpentSeconds = (session.timeSpentSeconds || 0) + 1;

    if (session.remainingSeconds % 5 === 0) {
      saveActiveSession(session);
    }

    if (session.remainingSeconds <= 0) {
      showToast('Waktu bagian ini habis! Jawaban disimpan otomatis.', 3500);
      handleFinishSection();
    }
  }

  function handleFinishSection() {
    if (!session) return;
    stopAudio(true);

    if (session.currentSectionPos < session.sectionIds.length - 1) {
      session.currentSectionPos += 1;
      session.currentQuestionIndex = 0;
      const nextSec = getSection(session.difficulty || 'standard', session.sectionIds[session.currentSectionPos]);
      session.remainingSeconds = nextSec.durationSeconds;
      session.phase = 'directions';
      saveActiveSession(session);
      currentView = 'directions';
      window.scrollTo({ top: 0 });
      return;
    }

    completeExam();
  }

  function completeExam() {
    const difficulty = session.difficulty || 'standard';
    const dataset = getDataset(difficulty);
    const sectionsResult = {};
    let totalCorrect = 0;
    let totalQuestions = 0;
    let totalFlagged = 0;

    for (const secId of session.sectionIds) {
      const sec = getSection(difficulty, secId);
      let correct = 0;
      for (const q of sec.questions) {
        totalQuestions++;
        if (session.answers[q.id] === q.correct) correct++;
        if (session.flags[q.id]) totalFlagged++;
      }
      totalCorrect += correct;

      const scaled = getSectionScaledScore(secId, correct, sec.questions.length);
      sectionsResult[secId] = {
        id: secId,
        title: sec.title,
        shortTitle: sec.shortTitle,
        correct,
        total: sec.questions.length,
        scaled,
        maxScaled: secId === 'reading' ? 67 : 68,
        feedback: getSectionFeedback(secId, scaled)
      };
    }

    const isFull = session.mode === 'full';
    let totalScore;
    let displayScore;

    if (isFull) {
      totalScore = calculateTotalScore(
        sectionsResult.listening.scaled,
        sectionsResult.structure.scaled,
        sectionsResult.reading.scaled
      );
      displayScore = String(totalScore);
    } else {
      const onlySec = sectionsResult[session.sectionIds[0]];
      totalScore = calculateTotalScore(onlySec.scaled, onlySec.scaled, onlySec.scaled);
      displayScore = `${onlySec.scaled} / ${onlySec.maxScaled}`;
    }

    const cefr = getCEFRLevel(totalScore);
    const baseModeLabel = isFull
      ? 'Full Test'
      : `Latihan ${sectionsResult[session.sectionIds[0]].shortTitle}`;

    const modeLabel = difficulty === 'beginner'
      ? `${baseModeLabel} (Pemula)`
      : difficulty === 'ptesol'
        ? `${baseModeLabel} (PTESOL UPI)`
        : difficulty === 'ptesol_practice'
          ? `${baseModeLabel} (Practice PTESOL)`
          : baseModeLabel;

    currentResult = {
      candidateName: session.candidateName,
      difficulty,
      difficultyLabel: dataset.label,
      mode: session.mode,
      modeLabel,
      sectionIds: [...session.sectionIds],
      sections: sectionsResult,
      totalScore,
      displayScore,
      cefrLevel: cefr.level,
      cefr,
      totalCorrect,
      totalQuestions,
      totalFlagged,
      timeSpentSeconds: session.timeSpentSeconds || 0,
      answers: { ...session.answers },
      flags: { ...session.flags },
      completedAt: new Date().toISOString()
    };

    history = saveResultToHistory({
      candidateName: currentResult.candidateName,
      difficulty,
      modeLabel: currentResult.modeLabel,
      sections: {
        listening: sectionsResult.listening ? { scaled: sectionsResult.listening.scaled } : null,
        structure: sectionsResult.structure ? { scaled: sectionsResult.structure.scaled } : null,
        reading: sectionsResult.reading ? { scaled: sectionsResult.reading.scaled } : null
      },
      displayScore: currentResult.displayScore,
      cefrLevel: currentResult.cefrLevel,
      completedAt: currentResult.completedAt
    });

    clearActiveSession(difficulty);
    savedSessions = loadAllActiveSessions();
    session = null;
    currentView = 'results';
    window.scrollTo({ top: 0 });
  }

  function handleReturnHome() {
    stopAudio(true);
    currentResult = null;
    savedSessions = loadAllActiveSessions();
    history = loadHistory();
    currentView = 'home';
    window.scrollTo({ top: 0 });
  }
</script>

{#if currentView === 'home'}
  <HomeView
    {savedSessions}
    {history}
    onStart={handleStart}
    onResume={handleResume}
    onDiscardSession={handleDiscardSession}
    onClearHistory={handleClearHistory}
  />
{:else if currentView === 'directions' && session && activeSection}
  <DirectionsView
    section={activeSection}
    difficulty={session.difficulty || 'standard'}
    stepNumber={session.currentSectionPos + 1}
    totalSteps={session.sectionIds.length}
    canGoBack={session.currentSectionPos === 0}
    onBack={handleReturnHome}
    onBegin={handleBeginSection}
    onNotify={showToast}
  />
{:else if currentView === 'exam' && session && activeSection}
  <ExamView
    {session}
    onSelectAnswer={handleSelectAnswer}
    onToggleFlag={handleToggleFlag}
    onJumpQuestion={handleJumpQuestion}
    onConsumeAudioPlay={handleConsumeAudioPlay}
    onTick={handleTick}
    onFinishSection={handleFinishSection}
    onNotify={showToast}
  />
{:else if currentView === 'results' && currentResult}
  <ResultsView result={currentResult} onRetakeHome={handleReturnHome} />
{/if}

{#if toastMsg}
  <div
    role="status"
    aria-live="polite"
    class="no-print fixed bottom-6 left-1/2 -translate-x-1/2 bg-navy-950 text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-xl z-50"
  >
    {toastMsg}
  </div>
{/if}
