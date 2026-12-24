import { useSyncExternalStore } from 'react';

let revealed = false;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach(listener => listener());
}

export function hideJourney() {
  if (hideTimer !== undefined) clearTimeout(hideTimer);
  hideTimer = undefined;
  if (revealed) {
    revealed = false;
    notify();
  }
}

export function revealJourney() {
  if (hideTimer !== undefined) clearTimeout(hideTimer);
  revealed = true;
  notify();
  hideTimer = setTimeout(hideJourney, 5000);
}

// Let the anchor's native navigation happen before removing it from the page.
export function consumeJourney() {
  setTimeout(hideJourney, 0);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useJourneyVisibility() {
  return useSyncExternalStore(subscribe, () => revealed, () => false);
}
