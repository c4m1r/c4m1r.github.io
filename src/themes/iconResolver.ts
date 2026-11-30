import type { ThemeId } from '../contexts/appContextTypes';
import type { FileSystemItem } from '../utils/FileSystem';
import { THEME_ASSETS, type ThemeAssetId, type ThemeAssets } from './webos/themeAssets';
import { MACOS_APP_ICON_BY_ID, MACOS_SYSTEM_ICON_BY_ID, getIosIconMap } from '../shells/desktop/appleIconAssets';
import { getFileAssociation } from './fileAssociations';
import loopsIcon from '../apps/loops/assets/favicon.ico';

type IconThemeAssets = ThemeAssets & { userAvatar?: string };

const APP_ASSET_KEYS: Readonly<Record<string, keyof IconThemeAssets>> = {
  about: 'userAvatar',
  'widget-gallery': 'controlPanelIcon',
  'internet-explorer': 'internetExplorerIcon',
  outlook: 'mailIcon',
  'windows-media-player': 'mediaPlayerIcon',
  winamp: 'winampIcon',
  paint: 'paintIcon',
  pictures: 'picturesIcon',
  calendar: 'calendarIcon',
  alarm: 'alarmIcon',
  snake: 'snakeIcon',
  solitaire: 'solitaireIcon',
  freecell: 'freecellIcon',
  hearts: 'heartsIcon',
  spider: 'spiderIcon',
  pinball: 'pinballIcon',
  memory: 'memoryIcon',
  news: 'newsIcon',
  currency: 'currencyIcon',
  wiki: 'richTextIcon',
  notepad: 'notepadIcon',
  'projects-grid': 'projectsIcon',
  help: 'helpIcon',
  'task-manager': 'performanceMonitorIcon',
  calculator: 'calculatorIcon',
  'control-panel': 'controlPanelIcon',
  terminal: 'terminalIcon',
  blog: 'richTextIcon',
  loops: 'loopsIcon',
  minesweeper: 'minesweeperIcon',
  doom1: 'doomIcon',
  doom2: 'doomIcon',
};

const APPLE_THEMES = new Set<ThemeId>(['macos-26']);
const IOS_THEMES = new Set<ThemeId>(['ios-5', 'ios-9', 'ios-16', 'ios-26']);

function getThemeAssets(theme: ThemeId): IconThemeAssets {
  const themeKey: ThemeAssetId = theme === 'win-98' || theme === 'win-xp' || theme === 'win2000' || theme === 'win7' || theme === 'webos'
    || theme === 'vista' || theme === 'win8' || theme === 'win10' || theme === 'win11'
    ? theme
    : 'webos';
  const assets = THEME_ASSETS[themeKey];
  // Windows 2000 currently has no independent semantic icon registry; use the
  // shared XP/WebOS base explicitly until the Win2000 bank is curated.
  return assets.folderIcon ? assets : themeKey === 'win2000' ? { ...THEME_ASSETS.webos, ...assets } : assets;
}

/**
 * Resolves presentation-only icons. FileSystemItem stays theme-neutral; explicit
 * content thumbnails remain authoritative, while app IDs are rendered through
 * the active OS icon registry.
 */
export function resolveFileIcon(item: FileSystemItem, theme: ThemeId): string {
  if (item.appId === 'loops') return loopsIcon;
  if (item.appId) {
    if (APPLE_THEMES.has(theme)) {
      const appleIcon = MACOS_APP_ICON_BY_ID[item.appId] ?? MACOS_SYSTEM_ICON_BY_ID[item.appId];
      if (appleIcon) return appleIcon;
    }
    if (IOS_THEMES.has(theme)) {
      const iosIcon = getIosIconMap(theme)[item.appId];
      if (iosIcon) return iosIcon;
    }
    const assets = getThemeAssets(theme);
    const assetKey = APP_ASSET_KEYS[item.appId];
    const themedIcon = assetKey ? assets[assetKey] : undefined;
    if (typeof themedIcon === 'string') return themedIcon;
  }

  if (item.type === 'system') {
    if (APPLE_THEMES.has(theme)) return MACOS_SYSTEM_ICON_BY_ID[item.id] ?? MACOS_APP_ICON_BY_ID['projects-grid'] ?? '';
    if (IOS_THEMES.has(theme)) return getIosIconMap(theme)['my-computer'] ?? '';
    return getThemeAssets(theme).computerIcon ?? getThemeAssets(theme).folderIcon ?? '';
  }
  if (item.type === 'drive') return getThemeAssets(theme).driveIcon ?? getThemeAssets(theme).computerIcon ?? getThemeAssets(theme).folderIcon ?? '';
  if (item.type === 'folder') {
    if (APPLE_THEMES.has(theme)) return MACOS_APP_ICON_BY_ID['projects-grid'] ?? getThemeAssets(theme).folderIcon ?? '';
    return getThemeAssets(theme).folderIcon ?? '';
  }
  if (item.mediaTrackId) return getThemeAssets(theme).winampIcon ?? getThemeAssets(theme).mediaPlayerIcon ?? '';
  if (item.content && typeof item.icon === 'string' && item.icon === item.content && /\.(png|jpe?g|gif|webp|svg|bmp|tiff?|avif|heic|ico)$/i.test(item.name)) return item.icon;
  const association = getFileAssociation(item.name);
  if (association) {
    if (APPLE_THEMES.has(theme) && association.defaultAppId) {
      const appleIcon = MACOS_APP_ICON_BY_ID[association.defaultAppId];
      if (appleIcon) return appleIcon;
    }
    if (IOS_THEMES.has(theme) && association.defaultAppId) {
      const iosIcon = getIosIconMap(theme)[association.defaultAppId];
      if (iosIcon) return iosIcon;
    }
    const associatedIcon = getThemeAssets(theme)[association.iconAsset];
    if (typeof associatedIcon === 'string') return associatedIcon;
  }
  return getThemeAssets(theme).richTextIcon ?? getThemeAssets(theme).folderIcon ?? '';
}
