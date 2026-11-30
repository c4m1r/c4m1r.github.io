export interface DesktopWidgetsVisibility {
  weather: boolean;
  clock: boolean;
  winamp: boolean;
  quotes: boolean;
  currency: boolean;
  monitor: boolean;
  news: boolean;
  gallery: boolean;
}

export const DEFAULT_WIDGETS_VISIBILITY: DesktopWidgetsVisibility = {
  weather: false,
  clock: false,
  winamp: false,
  quotes: false,
  currency: false,
  monitor: false,
  news: false,
  gallery: false,
};

export const WEBOS_DEFAULT_WIDGETS_VISIBILITY: DesktopWidgetsVisibility = {
  weather: true,
  clock: true,
  winamp: true,
  quotes: true,
  currency: true,
  monitor: true,
  news: true,
  gallery: true,
};

export const WIDGETS_STORAGE_KEY = 'webos_desktop_widgets_visibility_v1';

export function getStoredWidgetsVisibility(
  storageKey = WIDGETS_STORAGE_KEY,
  defaults: DesktopWidgetsVisibility = DEFAULT_WIDGETS_VISIBILITY,
): DesktopWidgetsVisibility {
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {
    // Keep the OS-specific defaults
  }
  return defaults;
}

export function saveStoredWidgetsVisibility(
  val: DesktopWidgetsVisibility,
  storageKey = WIDGETS_STORAGE_KEY,
): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(val));
    window.dispatchEvent(new CustomEvent('desktop-widgets-visibility-changed', { detail: val }));
  } catch {
    // Ignore
  }
}

// Shared dimensions across all widget types.
export function createDesktopWidgetPresets() {
  return [
    { id: 'compact', label: 'Компактный', width: 280, height: 140 },
    { id: 'standard', label: 'Стандартный', width: 340, height: 200 },
    { id: 'wide', label: 'Широкий', width: 420, height: 260 },
  ];
}

export const VISTA_DEFAULT_WIDGETS_VISIBILITY: DesktopWidgetsVisibility = {
  ...DEFAULT_WIDGETS_VISIBILITY, clock: true, monitor: true, news: true,
};

export type WidgetDesign = 'glass' | 'vista';
export type WidgetSide = 'left' | 'right';
export interface WidgetAppearance { design: WidgetDesign; side: WidgetSide; columns: 1 | 2; overrides?: Partial<Record<keyof DesktopWidgetsVisibility, WidgetDesign>>; }
export function getWidgetAppearance(theme: string): WidgetAppearance {
  const defaults: WidgetAppearance = { design: theme === 'vista' ? 'vista' : 'glass', side: 'right', columns: theme === 'vista' ? 1 : 2 };
  try {
    const oldVista = theme === 'vista' && localStorage.getItem('vista-sidebar-skin') === 'alternative';
    if (oldVista) defaults.design = 'glass';
    const saved = JSON.parse(localStorage.getItem('desktop-widget-appearance-v1:' + theme) ?? 'null');
    return { design: saved?.design === 'vista' || saved?.design === 'glass' ? saved.design : defaults.design,
      side: saved?.side === 'left' ? 'left' : 'right',
      columns: saved?.columns === 1 || saved?.columns === 2 ? saved.columns : defaults.columns,
      ...(saved?.overrides && typeof saved.overrides === 'object' ? { overrides: Object.fromEntries(Object.entries(saved.overrides).filter(([key, value]) => Object.prototype.hasOwnProperty.call(DEFAULT_WIDGETS_VISIBILITY, key) && (value === 'glass' || value === 'vista'))) } : {}) };
  } catch { return defaults; }
}
export function saveWidgetAppearance(theme: string, value: WidgetAppearance) {
  try { localStorage.setItem('desktop-widget-appearance-v1:' + theme, JSON.stringify(value)); } catch { /* session only */ }
  window.dispatchEvent(new CustomEvent('desktop-widget-appearance-changed', { detail: { theme, value } }));
}

export function getSharedWidgetVisibility(theme: string): DesktopWidgetsVisibility {
  const key = theme === 'webos' ? WIDGETS_STORAGE_KEY : WIDGETS_STORAGE_KEY + '_' + theme;
  if (theme === 'vista') {
    try {
      // Migrate the previous alternative Vista gallery's saved selections once.
      if (!localStorage.getItem(key) && localStorage.getItem('vista-sidebar-skin') === 'alternative') {
        const previous = JSON.parse(localStorage.getItem('desktop-apple-widget-visibility-v2') ?? 'null');
        if (previous) {
          const migrated = { ...DEFAULT_WIDGETS_VISIBILITY };
          for (const name of Object.keys(migrated) as Array<keyof DesktopWidgetsVisibility>) migrated[name] = name === 'clock' ? Boolean(previous.clock || previous.calendar) : Boolean(previous[name]);
          localStorage.setItem(key, JSON.stringify(migrated));
          return migrated;
        }
      }
    } catch { /* fall back to OS defaults */ }
  }
  return getStoredWidgetsVisibility(key, theme === 'webos' ? WEBOS_DEFAULT_WIDGETS_VISIBILITY : theme === 'vista' ? VISTA_DEFAULT_WIDGETS_VISIBILITY : DEFAULT_WIDGETS_VISIBILITY);
}

export function getWidgetDesign(appearance: WidgetAppearance, key: keyof DesktopWidgetsVisibility): WidgetDesign {
  return appearance.overrides?.[key] ?? appearance.design;
}
