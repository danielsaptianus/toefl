/**
 * TOEFL Listening Audio Engine (Robust Web Speech API ES Module)
 *
 * Fixes all common browser SpeechSynthesis issues:
 * 1. Holds active SpeechSynthesisUtterance reference to prevent V8 GC dropping onend.
 * 2. Delays speak() after cancel() to prevent Chromium same-tick cancel race.
 * 3. Splits long dialogue/lecture lines into sentence chunks (<180 chars) to avoid
 *    Chrome's 15-second remote-voice stall bug in Part B & Part C.
 * 4. Normalizes typographic punctuation (em-dashes, smart quotes) for Windows SAPI voices.
 * 5. Includes start watchdog (retries with OS default voice) and completion watchdog
 *    so playback never freezes indefinitely.
 */

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window
  ? window.speechSynthesis
  : null;

let voices = [];
let isPlaying = false;
let isPaused = false;
let playbackRate = 0.96;
let currentScriptId = null;
let currentChunkIndex = 0;
let activeChunks = [];
let onStateChange = null;

// Prevent V8 GC from collecting active utterance before onend fires
let activeUtterance = null;
let progressTimer = null;
let keepAliveTimer = null;
let nextLineTimeout = null;
let startWatchdog = null;
let finishWatchdog = null;

let chunkStartTime = 0;
let estimatedChunkDuration = 2500;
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

/**
 * Clean typographic punctuation that some Windows/Linux TTS voices pause or choke on
 */
function normalizeTextForTTS(text) {
  return String(text || '')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s*–\s*/g, ' to ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Split long lines (e.g. Part B / Part C lectures) into natural sentence chunks
 * so no single utterance triggers Chrome's 15-second SpeechSynthesis cutoff.
 */
function buildChunks(lines) {
  const chunks = [];
  const totalLines = lines.length;

  lines.forEach((line, lineIdx) => {
    const clean = normalizeTextForTTS(line.text);
    if (!clean) return;

    if (clean.length <= 165) {
      chunks.push({
        speaker: line.speaker,
        text: clean,
        lineIndex: lineIdx,
        totalLines,
        pauseAfterMs: 360
      });
      return;
    }

    // Split by sentence boundaries first
    const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
    const merged = [];
    let buffer = '';

    for (const rawSent of sentences) {
      const sent = rawSent.trim();
      if (!sent) continue;
      if (buffer && (buffer.length + sent.length + 1) > 165) {
        merged.push(buffer);
        buffer = sent;
      } else {
        buffer = buffer ? `${buffer} ${sent}` : sent;
      }
    }
    if (buffer) merged.push(buffer);

    merged.forEach((part, partIdx) => {
      chunks.push({
        speaker: line.speaker,
        text: part,
        lineIndex: lineIdx,
        totalLines,
        pauseAfterMs: partIdx === merged.length - 1 ? 380 : 120
      });
    });
  });

  return chunks;
}

function pickVoice(role) {
  if (!voices.length) loadVoices();
  if (!voices.length) return null;

  // Prefer local voices first on desktop to avoid flaky cloud TTS timeouts,
  // while still supporting Google/Microsoft Natural voices when available.
  const usVoices = voices.filter(v => /en[-_]US/i.test(v.lang));
  const pool = usVoices.length >= 2 ? usVoices : voices;
  const localPool = pool.filter(v => v.localService);
  const candidates = localPool.length >= 2 ? localPool : pool;

  const femaleHint = /female|zira|samantha|aria|jenny|ava|victoria|emma|michelle|google us english/i;
  const maleHint = /male|david|mark|alex|daniel|guy|christopher|andrew|ryan|roger|george/i;

  if (role === 'Woman' || role === 'Student (F)') {
    return candidates.find(v => femaleHint.test(v.name)) || candidates[0];
  }
  if (role === 'Man' || role === 'Student (M)' || role === 'Professor') {
    const male = candidates.find(v => maleHint.test(v.name));
    if (male) return male;
    return candidates.length > 1 ? candidates[1] : candidates[0];
  }
  return candidates.find(v => /aria|samantha|zira|david|google us/i.test(v.name)) || candidates[0];
}

function notify(extra = {}) {
  if (typeof onStateChange === 'function') {
    const chunk = activeChunks[currentChunkIndex];
    onStateChange({
      supported: Boolean(synth),
      isPlaying,
      isPaused,
      scriptId: currentScriptId,
      lineIndex: chunk ? chunk.lineIndex : 0,
      totalLines: chunk ? chunk.totalLines : 0,
      currentSpeaker: chunk?.speaker || '',
      playbackRate,
      ...extra
    });
  }
}

function clearTimers() {
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
  if (keepAliveTimer) {
    clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
  if (nextLineTimeout) {
    clearTimeout(nextLineTimeout);
    nextLineTimeout = null;
  }
  if (startWatchdog) {
    clearTimeout(startWatchdog);
    startWatchdog = null;
  }
  if (finishWatchdog) {
    clearTimeout(finishWatchdog);
    finishWatchdog = null;
  }
}

export function stopAudio(silent = false) {
  runToken++;
  clearTimers();
  activeUtterance = null;
  if (synth && (synth.speaking || synth.pending || synth.paused)) {
    try {
      synth.cancel();
    } catch {
      // ignore
    }
  }
  isPlaying = false;
  isPaused = false;
  currentChunkIndex = 0;
  if (!silent) {
    notify({ progress: 0, ended: false });
  }
}

function estimateDurationMs(text) {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
  const wordsPerSecond = 2.5 * playbackRate;
  return Math.max(1200, (words / wordsPerSecond) * 1000);
}

function speakChunk(index, token, useFallbackVoice = false) {
  if (token !== runToken || !isPlaying) return;

  if (index >= activeChunks.length) {
    clearTimers();
    activeUtterance = null;
    isPlaying = false;
    isPaused = false;
    currentChunkIndex = activeChunks.length;
    notify({ progress: 100, ended: true });
    return;
  }

  clearTimers();
  currentChunkIndex = index;
  const chunk = activeChunks[index];

  const utterance = new SpeechSynthesisUtterance(chunk.text);
  // Hold strong reference at module scope so Chrome GC never drops onend
  activeUtterance = utterance;

  if (!useFallbackVoice) {
    const voice = pickVoice(chunk.speaker);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || 'en-US';
    } else {
      utterance.lang = 'en-US';
    }
  } else {
    utterance.lang = 'en-US';
  }

  utterance.rate = playbackRate;
  if (chunk.speaker === 'Woman' || chunk.speaker === 'Student (F)') {
    utterance.pitch = 1.07;
  } else if (chunk.speaker === 'Man' || chunk.speaker === 'Professor') {
    utterance.pitch = 0.92;
  } else {
    utterance.pitch = 1.0;
  }

  estimatedChunkDuration = estimateDurationMs(chunk.text);
  chunkStartTime = Date.now();

  let hasStarted = false;
  let settled = false;
  let silentIdleTicks = 0;

  const advance = () => {
    if (settled || token !== runToken) return;
    settled = true;
    clearTimers();
    nextLineTimeout = setTimeout(() => {
      if (token === runToken && isPlaying) {
        speakChunk(index + 1, token, false);
      }
    }, chunk.pauseAfterMs);
  };

  utterance.onstart = () => {
    if (token !== runToken) return;
    hasStarted = true;
    chunkStartTime = Date.now();
    if (startWatchdog) {
      clearTimeout(startWatchdog);
      startWatchdog = null;
    }
  };

  utterance.onend = () => {
    if (token !== runToken) return;
    advance();
  };

  utterance.onerror = (err) => {
    if (token !== runToken || settled) return;
    const code = err?.error || '';
    if (code === 'interrupted' || code === 'canceled') return;

    // Retry once with browser default voice if a specific voice errored
    if (!useFallbackVoice) {
      settled = true;
      clearTimers();
      nextLineTimeout = setTimeout(() => {
        if (token === runToken && isPlaying) {
          speakChunk(index, token, true);
        }
      }, 120);
      return;
    }

    settled = true;
    clearTimers();
    activeUtterance = null;
    isPlaying = false;
    isPaused = false;
    notify({
      progress: 0,
      error: 'Browser tidak dapat memutar audio TTS. Gunakan tombol transkrip bantuan di bawah ini.'
    });
  };

  // Start watchdog: if voice fails to start within 3s, retry with default OS voice
  startWatchdog = setTimeout(() => {
    if (token !== runToken || settled || hasStarted || isPaused) return;
    if (synth.speaking) {
      hasStarted = true;
      return;
    }
    if (!useFallbackVoice) {
      settled = true;
      try { synth.cancel(); } catch {}
      nextLineTimeout = setTimeout(() => {
        if (token === runToken && isPlaying) {
          speakChunk(index, token, true);
        }
      }, 100);
    } else {
      // Fallback voice also couldn't start -> report error cleanly so user gets transcript
      settled = true;
      clearTimers();
      activeUtterance = null;
      isPlaying = false;
      isPaused = false;
      notify({
        progress: 0,
        error: 'Suara browser tidak merespons. Anda dapat menggunakan transkrip bantuan di bawah ini.'
      });
    }
  }, 3000);

  // Safety finish ceiling in case browser drops onend completely
  const maxChunkMs = Math.max(estimatedChunkDuration * 2.8, 12000);
  finishWatchdog = setTimeout(() => {
    if (token !== runToken || settled || isPaused) return;
    if (!synth.speaking && !synth.pending) {
      advance();
    }
  }, maxChunkMs);

  // Smooth progress updates + missed-onend detector
  progressTimer = setInterval(() => {
    if (token !== runToken || !isPlaying || isPaused) return;

    const elapsed = Date.now() - chunkStartTime;
    const chunkFraction = Math.min(0.95, elapsed / estimatedChunkDuration);
    const overall = ((currentChunkIndex + chunkFraction) / activeChunks.length) * 100;
    notify({ progress: Math.min(99, overall) });

    // If speech started and browser finished speaking without firing onend, recover cleanly
    if (hasStarted && !synth.speaking && !synth.pending) {
      silentIdleTicks++;
      if (silentIdleTicks >= 8) { // ~1 second idle after speaking stopped
        advance();
      }
    } else {
      silentIdleTicks = 0;
    }
  }, 125);

  // Chrome keep-alive heartbeat (prevents silent pause on desktop Chrome)
  keepAliveTimer = setInterval(() => {
    if (token !== runToken || !isPlaying || isPaused) return;
    if (synth.speaking && !synth.paused) {
      try {
        synth.resume();
      } catch {
        // ignore
      }
    }
  }, 8500);

  notify({
    progress: (index / activeChunks.length) * 100,
    ended: false
  });

  try {
    if (synth.paused) synth.resume();
    synth.speak(utterance);
  } catch {
    if (!useFallbackVoice) {
      settled = true;
      speakChunk(index, token, true);
    }
  }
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

  const wasActive = synth.speaking || synth.pending || synth.paused;
  stopAudio(true);

  currentScriptId = scriptId;
  activeChunks = buildChunks(Array.isArray(lines) ? lines : []);
  if (!activeChunks.length) return false;

  isPlaying = true;
  isPaused = false;
  currentChunkIndex = 0;
  const token = ++runToken;

  // Give Chromium 70ms after synth.cancel() so the new utterance isn't swallowed
  if (wasActive) {
    nextLineTimeout = setTimeout(() => {
      if (token === runToken && isPlaying) {
        speakChunk(0, token, false);
      }
    }, 70);
  } else {
    speakChunk(0, token, false);
  }

  return true;
}

export function togglePauseAudio() {
  if (!synth || !isPlaying) return;
  if (isPaused) {
    try { synth.resume(); } catch {}
    isPaused = false;
    chunkStartTime = Date.now();
  } else {
    try { synth.pause(); } catch {}
    isPaused = true;
  }
  notify();
}

export function setAudioRate(rate) {
  playbackRate = Math.max(0.75, Math.min(1.25, rate));
  notify();
}

export function getAudioState() {
  const chunk = activeChunks[currentChunkIndex];
  return {
    supported: Boolean(synth),
    isPlaying,
    isPaused,
    scriptId: currentScriptId,
    lineIndex: chunk ? chunk.lineIndex : 0,
    totalLines: chunk ? chunk.totalLines : 0,
    currentSpeaker: chunk?.speaker || '',
    playbackRate
  };
}
