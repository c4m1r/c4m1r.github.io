/**
 * Which apps are pinned to the Windows 10/11 Start menu (the tile grid / pinned grid), persisted
 * across sessions and shared between the two skins since they share the same app model. Each skin
 * seeds its own default set the first time (its existing tile/pin layout); once the user pins or
 * unpins anything, the explicit list takes over from then on, for both skins alike.
 */

const PIN_STORAGE_KEY = 'c4m1r-startmenu-pinned-v1';

export function loadPinnedIds(defaults: string[]): string[] {
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = localStorage.getItem(PIN_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === 'string') : defaults;
  } catch {
    return defaults;
  }
}

export function savePinnedIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage can be unavailable (private browsing, quota); pinning just won't persist.
  }
}

export function togglePinnedId(current: string[], id: string): string[] {
  return current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id];
}
