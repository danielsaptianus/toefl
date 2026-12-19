/**
 * LocalStorage helpers & formatting utilities
 * Uses isolated session keys per test mode (standard, beginner, ptesol, ptesol_practice)
 * so auto-saved progress never collides across modes.
 */

const SESSION_KEYS = {
  standard: 'toefl_itp_active_session_v1',
  beginner: 'toefl_itp_active_session_beginner_v1',
  ptesol: 'toefl_itp_active_session_ptesol_v1',
  ptesol_practice: 'toefl_itp_active_session_ptesol_practice_v1'
};

const HISTORY_KEY = 'toefl_itp_history_v1';

function getSessionKey(difficulty = 'standard') {
  return SESSION_KEYS[difficulty] || SESSION_KEYS.standard;
}

function parseSessionRaw(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.sectionIds) || !parsed.sectionIds.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveSession(session) {
  if (!session) return;
  const difficulty = session.difficulty || 'standard';
  try {
    localStorage.setItem(getSessionKey(difficulty), JSON.stringify(session));
  } catch {
    // ignore storage quota errors
  }
}

export function loadActiveSession(difficulty = 'standard') {
  try {
    const key = getSessionKey(difficulty);
    const parsed = parseSessionRaw(localStorage.getItem(key));
    if (parsed) {
      const actualDifficulty = parsed.difficulty || 'standard';
      if (difficulty === 'standard' && actualDifficulty !== 'standard') {
        return null;
      }
      return { ...parsed, difficulty: actualDifficulty };
    }

    // Legacy fallback for older beginner sessions stored under the standard key
    if (difficulty === 'beginner') {
      const legacy = parseSessionRaw(localStorage.getItem(SESSION_KEYS.standard));
      if (legacy && legacy.difficulty === 'beginner') {
        localStorage.setItem(SESSION_KEYS.beginner, JSON.stringify(legacy));
        localStorage.removeItem(SESSION_KEYS.standard);
        return legacy;
      }
    }

    return null;
  } catch {
    return null;
  }
}

export function loadAllActiveSessions() {
  return {
    standard: loadActiveSession('standard'),
    beginner: loadActiveSession('beginner'),
    ptesol: loadActiveSession('ptesol'),
    ptesol_practice: loadActiveSession('ptesol_practice')
  };
}

export function clearActiveSession(difficulty = 'standard') {
  try {
    localStorage.removeItem(getSessionKey(difficulty));
  } catch {
    // ignore
  }
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveResultToHistory(entry) {
  try {
    const history = loadHistory();
    history.unshift(entry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
    return history.slice(0, 20);
  } catch {
    return [];
  }
}

export function clearHistoryStorage() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateID(isoString) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}
