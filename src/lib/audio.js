/**
 * TOEFL Listening Audio Engine (Web Speech API ES Module)
 */

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window
  ? window.speechSynthesis
  : null;

let voices = [];
let isPlaying = false;
let isPaused = false;
let playbackRate = 0.96;
let currentScriptId = null;
let currentLineIndex = 0;
let activeLines = [];
let onStateChange = null;
let progressTimer = null;
let lineStartTime = 0;
let estimatedLineDuration = 2500;
let runToken = 0;

function loadVoices() {
  if (!synth) return;
  const all = synth.getVoices();
  if (all && all.length) {
    voices = all.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (!voices.length) voices = all;
  }
}

if (synth) {
  loadVoices();
  if (typeof synth.onvoiceschanged !== 'undefined') {
    synth.onvoiceschanged = loadVoices;
  }
}

function pickVoice(role) {
  if (!voices.length) loadVoices();
  if (!voices.length) return null;

  const usVoices = voices.filter(v => /en[-_]US/i.test(v.lang));
  const pool = usVoices.length >= 2 ? usVoices : voices;

  const femaleHint = /female|zira|samantha|aria|jenny|ava|victoria|google us english/i;
  const maleHint = /male|david|mark|alex|daniel|guy|christopher|andrew/i;

  if (role === 'Woman' || role === 'Student (F)') {
    return pool.find(v => femaleHint.test(v.name)) || pool[0];
  }
  if (role === 'Man' || role === 'Student (M)' || role === 'Professor') {
    return pool.find(v => maleHint.test(v.name)) || pool[pool.length > 1 ? 1 : 0];
  }
  return pool.find(v => /google us|aria|samantha|david/i.test(v.name)) || pool[0];
}

function notify(extra = {}) {
  if (typeof onStateChange === 'function') {
    onStateChange({
      supported: Boolean(synth),
      isPlaying,
      isPaused,
      scriptId: currentScriptId,
      lineIndex: currentLineIndex,
      totalLines: activeLines.length,
      currentSpeaker: activeLines[currentLineIndex]?.speaker || '',
      playbackRate,
      ...extra
    });
  }
}

function clearProgressTimer() {
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
}

export function stopAudio(silent = false) {
  runToken++;
  clearProgressTimer();
  if (synth) {
    try {
      synth.cancel();
    } catch {
      // ignore
    }
  }
  isPlaying = false;
  isPaused = false;
  currentLineIndex = 0;
  if (!silent) {
    notify({ progress: 0, ended: false });
  }
}

function estimateDurationMs(text) {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
  const wordsPerSecond = 2.6 * playbackRate;
  return Math.max(1200, (words / wordsPerSecond) * 1000);
}

function speakLine(index, token) {
  if (token !== runToken) return;

  if (index >= activeLines.length) {
    clearProgressTimer();
    isPlaying = false;
    isPaused = false;
    currentLineIndex = activeLines.length;
    notify({ progress: 100, ended: true });
    return;
  }

  currentLineIndex = index;
  const line = activeLines[index];
  const utterance = new SpeechSynthesisUtterance(line.text);

  const voice = pickVoice(line.speaker);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || 'en-US';
  utterance.rate = playbackRate;

  if (line.speaker === 'Woman' || line.speaker === 'Student (F)') {
    utterance.pitch = 1.08;
  } else if (line.speaker === 'Man' || line.speaker === 'Professor') {
    utterance.pitch = 0.92;
  } else {
    utterance.pitch = 1.0;
  }

  estimatedLineDuration = estimateDurationMs(line.text);
  lineStartTime = Date.now();

  clearProgressTimer();
  progressTimer = setInterval(() => {
    if (token !== runToken || !isPlaying || isPaused) return;
    const elapsed = Date.now() - lineStartTime;
    const lineFraction = Math.min(0.95, elapsed / estimatedLineDuration);
    const overall = ((currentLineIndex + lineFraction) / activeLines.length) * 100;
    notify({ progress: Math.min(99, overall) });
  }, 120);

  utterance.onend = () => {
    if (token !== runToken) return;
    clearProgressTimer();
    setTimeout(() => {
      if (token === runToken && isPlaying) {
        speakLine(index + 1, token);
      }
    }, 320);
  };

  utterance.onerror = (err) => {
    if (token !== runToken) return;
    if (err && err.error === 'interrupted') return;
    clearProgressTimer();
    isPlaying = false;
    isPaused = false;
    notify({ progress: 0, error: 'Browser tidak dapat memutar audio TTS. Gunakan tombol transkrip bantuan.' });
  };

  notify({
    progress: (index / activeLines.length) * 100,
    ended: false
  });

  synth.speak(utterance);
}

export function playAudio(scriptId, lines, callback) {
  onStateChange = callback;

  if (!synth) {
    notify({
      supported: false,
      progress: 0,
      error: 'Browser Anda tidak mendukung Web Speech API.'
    });
    return false;
  }

  stopAudio(true);
  currentScriptId = scriptId;
  activeLines = Array.isArray(lines) ? lines : [];
  if (!activeLines.length) return false;

  isPlaying = true;
  isPaused = false;
  const token = ++runToken;
  speakLine(0, token);
  return true;
}

export function togglePauseAudio() {
  if (!synth || !isPlaying) return;
  if (isPaused) {
    synth.resume();
    isPaused = false;
  } else {
    synth.pause();
    isPaused = true;
  }
  notify();
}

export function setAudioRate(rate) {
  playbackRate = Math.max(0.75, Math.min(1.25, rate));
  notify();
}

export function getAudioState() {
  return {
    supported: Boolean(synth),
    isPlaying,
    isPaused,
    scriptId: currentScriptId,
    playbackRate
  };
}
