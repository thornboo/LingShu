import { useSyncExternalStore } from 'react';

const IDLE_THRESHOLD_MS = 90 * 1000; // Consider idle after 90 seconds with no user activity

let isWindowFocused = !document.hidden;
let isIdle = false;
let idleTimeoutId: ReturnType<typeof setTimeout> | null = null;
let _lastUserActivityTs = Date.now();
const listeners = new Set<() => void>();

let cachedSnapshot = { isWindowFocused, isIdle };

function updateSnapshot() {
  cachedSnapshot = { isWindowFocused, isIdle };
}

function notifyListeners() {
  updateSnapshot();
  for (const listener of listeners) {
    listener();
  }
}

function resetIdleTimer() {
  _lastUserActivityTs = Date.now();

  if (idleTimeoutId) {
    clearTimeout(idleTimeoutId);
  }

  if (isIdle) {
    isIdle = false;
    notifyListeners();
  }

  // Only start idle detection when the window is focused.
  if (isWindowFocused) {
    idleTimeoutId = setTimeout(() => {
      isIdle = true;
      notifyListeners();
    }, IDLE_THRESHOLD_MS);
  }
}

function handleUserActivity() {
  resetIdleTimer();
}

function handleVisibilityChange() {
  const wasFocused = isWindowFocused;
  isWindowFocused = !document.hidden;

  if (isWindowFocused && !wasFocused) {
    // Window regained focus; reset idle state.
    resetIdleTimer();
  } else if (!isWindowFocused && wasFocused) {
    // Window lost focus; enter idle immediately.
    if (idleTimeoutId) {
      clearTimeout(idleTimeoutId);
      idleTimeoutId = null;
    }
    isIdle = true;
    notifyListeners();
  }
}

function handleWindowFocus() {
  if (!isWindowFocused) {
    isWindowFocused = true;
    resetIdleTimer();
  }
}

function handleWindowBlur() {
  if (isWindowFocused) {
    isWindowFocused = false;
    if (idleTimeoutId) {
      clearTimeout(idleTimeoutId);
      idleTimeoutId = null;
    }
    isIdle = true;
    notifyListeners();
  }
}

if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('focus', handleWindowFocus);
  window.addEventListener('blur', handleWindowBlur);

  // Listen for user activity events.
  const userActivityEvents = ['mousemove', 'keydown', 'mousedown', 'wheel', 'touchstart'];
  for (const event of userActivityEvents) {
    window.addEventListener(event, handleUserActivity, { passive: true });
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot() {
  return cachedSnapshot;
}

const serverSnapshot = { isWindowFocused: true, isIdle: false };
function getServerSnapshot() {
  return serverSnapshot;
}

export function useWindowFocus() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useShouldPoll() {
  const { isIdle } = useWindowFocus();
  return !isIdle;
}
