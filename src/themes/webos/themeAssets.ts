// WebOS assets - используем assets из winxp темы
import folderPlainWebos from '../winxp/assets/icons/folder_plain.png';
import driveXpIcon from '../winxp/icons/devices/drive-hdd/32x32.png';
import myComputerWebos from '../winxp/assets/icons/mycomputer.png';
import recycleBinWebos from '../winxp/assets/icons/recycling_bin.png';
import folderDocumentsWebos from '../winxp/assets/icons/folder-documents.png';
import folderPicturesWebos from '../winxp/assets/icons/folder-pictures.png';
import folderMusicWebos from '../winxp/assets/icons/folder-music.png';
import folderRecentWebos from '../winxp/assets/icons/folder-recent.png';
import trayExpandWebos from '../winxp/assets/widgets/tray-expand.png';
import ieIconWebos from '../winxp/assets/icons/ie.png';
import mailIconWebos from '../winxp/assets/icons/outlook.png';
import mediaPlayerIconWebos from '../winxp/assets/icons/mediaplayer.png';
import winampIconWebos from '../winxp/assets/icons/winamp.png';
import loopsIcon from '../../apps/loops/assets/favicon.ico';
import gamesIconWebos from '../winxp/assets/icons/pinball.png';
import projectsIconWebos from '../winxp/assets/icons/folder_program.png';
import userAvatarWebos from '../winxp/assets/user.gif';
import windowsLogoWebos from '../winxp/assets/windows.png';
import vistaWallpaper from '../vista/assets/wallpaper.jpg';
import vistaStartOrb from '../vista/assets/start-orb.png';
import bootWallpaperWebos from '../../content/pictures/wallpapers/windows/winxp-bliss.jpg';
import minesweeperIconWebos from '../../apps/minesweeper/assets/icon.png';
import calculatorIconWebos from '../winxp/assets/icons/calc.png';
import paintIconWebos from '../winxp/assets/icons/paint.png';
import controlPanelIconWebos from '../winxp/assets/icons/hardware.png';
import notepadIconWebos from '../winxp/assets/icons/Notepad.png';
import picturesIconWebos from '../winxp/assets/icons/Windows Picture and Fax Viewer.png';
import richTextIconWebos from '../winxp/assets/icons/filetypes/rich-text.png';
import bootLogoWebos from './assets/boot/boot-windows-logo.png';
import bootProgressWebos from '../winxp/assets/boot/boot-progress.png';
import doomIconWebos from '../../apps/doom/assets/doom-icon-32.png';
import gamesFolderIconWebos from '../winxp/assets/icons/filetypes/folder-favorites.png';
import appearanceIconWebos from '../winxp/assets/icons/appearance.png';
import networkIconWebos from '../winxp/assets/icons/internet.png';
import addRemoveIconWebos from '../winxp/assets/icons/folder_program.png';
import soundIconWebos from '../winxp/assets/icons/sound.png';
import maintenanceIconWebos from '../winxp/assets/icons/green_shield.png';
import hardwareIconWebos from '../winxp/assets/icons/printers-and-faxes.png';
import usersIconWebos from '../winxp/assets/icons/users.png';
import regionalIconWebos from '../winxp/assets/icons/earth.png';
import accessibilityIconWebos from '../winxp/assets/icons/help.png';
import volumeIconWebos from '../winxp/assets/icons/Volume.png';
import muteIconWebos from '../winxp/assets/icons/Mute.png';
import fullscreenIconWebos from '../winxp/assets/icons/full-screen-icon-sm.webp';
import notificationIconWebos from '../winxp/assets/icons/Information.png';
import calendarIconWebos from '../winxp/assets/icons/Date and Time.png';
import alarmIconWebos from '../winxp/assets/icons/Application Window.png';
import snakeIconAsset from '../../apps/games/assets/snake-icon.svg';
import solitaireIconWebos from '../winxp/assets/icons/solitaire.png';
import freecellIconWebos from '../winxp/assets/icons/freecell.png';
import heartsIconWebos from '../winxp/assets/icons/Hearts.png';
import spiderIconWebos from '../winxp/assets/icons/Spider Solitaire.png';
import pinballIconWebos from '../winxp/assets/icons/pinball.png';
import memoryIconAsset from '../../apps/games/assets/memory-icon.svg';
import terminalIconWebos from '../winxp/assets/icons/cmd.png';
import rssNewsIcon from '../../assets/icons/rss-icon.svg';
import currencyDollarIcon from '../../assets/icons/currency-dollar-icon.svg';
import runIconWebos from '../winxp/assets/icons/run.png';
import helpIconWebos from '../winxp/assets/icons/help.png';
import performanceMonitorIconWebos from '../winxp/assets/icons/Performance Monitor.png';
import searchIconWebos from '../winxp/assets/icons/search.png';
import printersIconWebos from '../winxp/assets/icons/printers-and-faxes.png';
import { WIN7_ASSETS } from '../win7/assets';
import { WIN7_ICON_ASSETS } from '../win7/iconAssets';
import { WIN10_ICON_ASSETS } from '../win10/assets';
import win10Wallpaper from '../win10/assets/wallpaper.jpg';
import win11Wallpaper from '../win11/assets/wallpaper.jpg';
import win8Wallpaper from '../win8/assets/wallpaper.jpg';
import { WIN11_ICON_ASSETS } from '../win11/assets';
import { WIN2000_ICON_ASSETS } from '../win2000/iconAssets';
import win2000SideBar from '../win2000/assets/sideBar.png';
import win2000MenuSeparator from '../win2000/assets/startMenu_separator.png';
import win2000MenuArrow from '../win2000/assets/startMenu_arrow.png';
import win2000TaskbarTile from '../win2000/assets/taskbar.png';
import { OS_SOUNDS } from '../../assets/os-sounds';
import win98StartIcon from '../win98/icons/system/start98/32x32-0.png';
import { WIN98_ICON_ASSETS } from '../win98/iconAssets';

type StartMenuIconSet = {
  internetExplorer?: string;
  outlook?: string;
  windowsMediaPlayer?: string;
  games?: string;
  projects?: string;
  minesweeper?: string;
  calculator?: string;
  paint?: string;
};

type PlaceIconSet = {
  myDocuments?: string;
  myPictures?: string;
  myMusic?: string;
  myComputer?: string;
  recentDocuments?: string;
  controlPanel?: string;
  programAccess?: string;
  connectTo?: string;
  printers?: string;
  help?: string;
  search?: string;
  run?: string;
};

export type ThemeAssetId = 'webos' | 'win-xp' | 'win-98' | 'win7' | 'win2000' | 'vista' | 'win8' | 'win10' | 'win11';

export interface ThemeAssets {
  folderIcon?: string;
  computerIcon?: string;
  recycleIcon?: string;
  recycleFullIcon?: string;
  driveIcon?: string;
  startButtonIcon?: string;
  startButtonHoverIcon?: string;
  /** Start menu banner strip (native pixel art, with its own lettering). */
  startMenuSidebar?: string;
  /** Start menu separator line (native pixel art). */
  startMenuSeparator?: string;
  /** Submenu arrow (native pixel art). */
  startMenuArrow?: string;
  /** Taskbar background tile (native pixel art). */
  taskbarTile?: string;
  trayExpandIcon?: string;
  wallpaper?: string;
  userAvatar?: string;
  internetExplorerIcon?: string;
  mailIcon?: string;
  mediaPlayerIcon?: string;
  winampIcon?: string;
  loopsIcon?: string;
  gamesIcon?: string;
  doomIcon?: string;
  gamesFolderIcon?: string;
  projectsIcon?: string;
  minesweeperIcon?: string;
  calculatorIcon?: string;
  paintIcon?: string;
  controlPanelIcon?: string;
  notepadIcon?: string;
  picturesIcon?: string;
  helpIcon?: string;
  performanceMonitorIcon?: string;
  richTextIcon?: string;
  bootLogo?: string;
  bootProgress?: string;
  /** Boot animation video, warmed into the HTTP cache at GRUB selection. */
  bootVideo?: string;
  startupSound?: string;
  shutdownSound?: string;
  logoffSound?: string;
  volumeIcon?: string;
  muteIcon?: string;
  fullscreenIcon?: string;
  notificationIcon?: string;
  /** Calendar app icon (Date and Time.png) */
  calendarIcon?: string;
  alarmIcon?: string;
  snakeIcon?: string;
  solitaireIcon?: string;
  freecellIcon?: string;
  heartsIcon?: string;
  spiderIcon?: string;
  pinballIcon?: string;
  memoryIcon?: string;
  /** Terminal app icon (cmd.png) */
  terminalIcon?: string;
  /** News app icon (RSS) */
  newsIcon?: string;
  /** Currency / Market Rates app icon ($) */
  currencyIcon?: string;
  startMenuIcons: StartMenuIconSet;
  placesIcons: PlaceIconSet;
  uiSounds?: {
    menuOpen?: string;
    menuClose?: string;
    menuHover?: string;
    launchApp?: string;
    minimize?: string;
    restore?: string;
    error?: string;
    closeWindow?: string;
  };
  controlPanelIcons?: Record<string, string>;
}

const sharedWebosAssets: ThemeAssets = {
  folderIcon: folderPlainWebos,
  computerIcon: myComputerWebos,
  recycleIcon: recycleBinWebos,
  startButtonIcon: windowsLogoWebos,
  trayExpandIcon: trayExpandWebos,
  wallpaper: bootWallpaperWebos,
  userAvatar: userAvatarWebos,
  internetExplorerIcon: ieIconWebos,
  mailIcon: mailIconWebos,
  mediaPlayerIcon: mediaPlayerIconWebos,
  winampIcon: winampIconWebos,
  loopsIcon,
  gamesIcon: gamesIconWebos,
  gamesFolderIcon: gamesFolderIconWebos,
  projectsIcon: projectsIconWebos,
  minesweeperIcon: minesweeperIconWebos,
  calculatorIcon: calculatorIconWebos,
  paintIcon: paintIconWebos,
  controlPanelIcon: controlPanelIconWebos,
  doomIcon: doomIconWebos,
  notepadIcon: notepadIconWebos,
  picturesIcon: picturesIconWebos,
  helpIcon: helpIconWebos,
  performanceMonitorIcon: performanceMonitorIconWebos,
  richTextIcon: richTextIconWebos,
  bootLogo: bootLogoWebos,
  bootProgress: bootProgressWebos,
  calendarIcon: calendarIconWebos,
  alarmIcon: alarmIconWebos,
  snakeIcon: snakeIconAsset,
  solitaireIcon: solitaireIconWebos,
  freecellIcon: freecellIconWebos,
  heartsIcon: heartsIconWebos,
  spiderIcon: spiderIconWebos,
  pinballIcon: pinballIconWebos,
  memoryIcon: memoryIconAsset,
  terminalIcon: terminalIconWebos,
  newsIcon: rssNewsIcon,
  currencyIcon: currencyDollarIcon,
  volumeIcon: volumeIconWebos,
  muteIcon: muteIconWebos,
  fullscreenIcon: fullscreenIconWebos,
  notificationIcon: notificationIconWebos,
  startupSound: OS_SOUNDS.winxp.startup,
  shutdownSound: OS_SOUNDS.winxp.shutdown,
  logoffSound: OS_SOUNDS.winxp.logoff,
  uiSounds: {
    menuOpen: OS_SOUNDS.winxp['nav-start'],
    launchApp: OS_SOUNDS.winxp.launch,
    minimize: OS_SOUNDS.winxp.minimize,
    restore: OS_SOUNDS.winxp.restore,
    error: OS_SOUNDS.winxp.error,
  },
  startMenuIcons: {
    internetExplorer: ieIconWebos,
    outlook: mailIconWebos,
    windowsMediaPlayer: mediaPlayerIconWebos,
    games: gamesIconWebos,
    projects: projectsIconWebos,
    minesweeper: minesweeperIconWebos,
    calculator: calculatorIconWebos,
    paint: paintIconWebos,
  },
  placesIcons: {
    myDocuments: folderDocumentsWebos,
    myPictures: folderPicturesWebos,
    myMusic: folderMusicWebos,
    myComputer: myComputerWebos,
    recentDocuments: folderRecentWebos,
    controlPanel: controlPanelIconWebos,
    programAccess: folderPlainWebos,
    connectTo: networkIconWebos,
    printers: printersIconWebos,
    help: helpIconWebos,
    search: searchIconWebos,
    run: runIconWebos,
  },
  controlPanelIcons: {
    appearance: appearanceIconWebos,
    network: networkIconWebos,
    programs: addRemoveIconWebos,
    sounds: soundIconWebos,
    maintenance: maintenanceIconWebos,
    hardware: hardwareIconWebos,
    users: usersIconWebos,
    regional: regionalIconWebos,
    accessibility: accessibilityIconWebos,
  },
};

const xpThemeAssets: ThemeAssets = {
  ...sharedWebosAssets,
  driveIcon: driveXpIcon,
  startMenuIcons: { ...sharedWebosAssets.startMenuIcons },
  placesIcons: { ...sharedWebosAssets.placesIcons },
};

const win7ThemeAssets: ThemeAssets = {
  ...sharedWebosAssets,
  ...WIN7_ICON_ASSETS,
  startupSound: WIN7_ASSETS.startupSound,
  bootVideo: WIN7_ASSETS.bootVideo,
  shutdownSound: WIN7_ASSETS.shutdownSound,
  logoffSound: WIN7_ASSETS.logoffSound,
  // Windows 7 UI events from its own default scheme; the XP set is not inherited.
  uiSounds: { ...WIN7_ASSETS.uiSounds },
  startMenuIcons: {
    ...sharedWebosAssets.startMenuIcons,
    ...WIN7_ICON_ASSETS.startMenuIcons,
  },
  placesIcons: {
    ...sharedWebosAssets.placesIcons,
    ...WIN7_ICON_ASSETS.placesIcons,
  },
};

// Windows Vista: the Windows 7 icon and sound base with Vista's own wallpaper and Start orb.
const vistaThemeAssets: ThemeAssets = {
  ...win7ThemeAssets,
  wallpaper: vistaWallpaper,
  startButtonIcon: vistaStartOrb,
  // One recorded startup chime per desktop logon; no second Welcome sound.
  startupSound: OS_SOUNDS.vista.startup,
  shutdownSound: OS_SOUNDS.vista.shutdown,
  logoffSound: OS_SOUNDS.vista.logoff,
  uiSounds: {
    ...WIN7_ASSETS.uiSounds,
    menuOpen: OS_SOUNDS.vista['nav-start'],
    minimize: OS_SOUNDS.vista.minimize,
    restore: OS_SOUNDS.vista.restore,
    error: OS_SOUNDS.vista.error,
  },
};

export const THEME_ASSETS: Record<ThemeAssetId, ThemeAssets> = {
  webos: sharedWebosAssets,
  'win-xp': xpThemeAssets,
  win7: win7ThemeAssets,
  vista: vistaThemeAssets,
  // Windows 8 keeps the Windows 7 base (Aero cursors and sounds) with its own default wallpaper (daisy). Icons still come from Windows 7.
  win8: {
    ...win7ThemeAssets,
    startupSound: '',
    logoffSound: '',
    shutdownSound: '',
    wallpaper: win8Wallpaper,
  },
  // Windows 10 keeps the Windows 7 base and swaps in its own system icons (eat/ reference set).
  win10: {
    ...win7ThemeAssets,
    startupSound: '', logoffSound: '', shutdownSound: '',
    wallpaper: win10Wallpaper,
    folderIcon: WIN10_ICON_ASSETS.folderIcon,
    computerIcon: WIN10_ICON_ASSETS.computerIcon,
    driveIcon: WIN10_ICON_ASSETS.driveIcon,
    recycleIcon: WIN10_ICON_ASSETS.recycleIcon,
    recycleFullIcon: WIN10_ICON_ASSETS.recycleFullIcon,
    placesIcons: { ...win7ThemeAssets.placesIcons, ...WIN10_ICON_ASSETS.placesIcons },
  },
  // Windows 11 keeps the Windows 7 base for sounds and start menu art, with its own wallpaper (default "Bloom", img0) and system icons on top.
  win11: {
    ...win7ThemeAssets,
    startupSound: '', logoffSound: '', shutdownSound: '',
    wallpaper: win11Wallpaper,
    folderIcon: WIN11_ICON_ASSETS.folderIcon,
    computerIcon: WIN11_ICON_ASSETS.computerIcon,
    driveIcon: WIN11_ICON_ASSETS.driveIcon,
    recycleIcon: WIN11_ICON_ASSETS.recycleIcon,
    placesIcons: { ...win7ThemeAssets.placesIcons, ...WIN11_ICON_ASSETS.placesIcons },
  },
  'win-98': {
    ...sharedWebosAssets,
    ...WIN98_ICON_ASSETS,
    startButtonIcon: win98StartIcon,
    winampIcon: WIN98_ICON_ASSETS.mediaPlayerIcon,
    richTextIcon: WIN98_ICON_ASSETS.notepadIcon,
    gamesIcon: WIN98_ICON_ASSETS.minesweeperIcon,
    gamesFolderIcon: WIN98_ICON_ASSETS.folderIcon,
    startMenuIcons: {
      internetExplorer: WIN98_ICON_ASSETS.internetExplorerIcon,
      outlook: WIN98_ICON_ASSETS.mailIcon,
      windowsMediaPlayer: WIN98_ICON_ASSETS.mediaPlayerIcon,
      games: WIN98_ICON_ASSETS.minesweeperIcon,
      projects: WIN98_ICON_ASSETS.folderIcon,
      minesweeper: WIN98_ICON_ASSETS.minesweeperIcon,
      calculator: WIN98_ICON_ASSETS.calculatorIcon,
      paint: WIN98_ICON_ASSETS.paintIcon,
    },
    placesIcons: {
      myDocuments: WIN98_ICON_ASSETS.myDocumentsIcon, 
      myPictures: WIN98_ICON_ASSETS.picturesIcon,
      myMusic: WIN98_ICON_ASSETS.mediaPlayerIcon,
      myComputer: WIN98_ICON_ASSETS.computerIcon,
      recentDocuments: WIN98_ICON_ASSETS.folderIcon,
      controlPanel: WIN98_ICON_ASSETS.controlPanelIcon,
      programAccess: WIN98_ICON_ASSETS.folderIcon,
      connectTo: WIN98_ICON_ASSETS.networkIcon,
      help: WIN98_ICON_ASSETS.helpIcon,
      search: WIN98_ICON_ASSETS.searchIcon,
      run: WIN98_ICON_ASSETS.terminalIcon,
    },
    controlPanelIcons: {
      appearance: WIN98_ICON_ASSETS.computerIcon,
      network: WIN98_ICON_ASSETS.networkIcon,
      programs: WIN98_ICON_ASSETS.folderIcon,
      sounds: WIN98_ICON_ASSETS.soundIcon,
      hardware: WIN98_ICON_ASSETS.computerIcon,
      accessibility: WIN98_ICON_ASSETS.helpIcon,
    },
    startupSound: OS_SOUNDS.win98.startup,
    shutdownSound: OS_SOUNDS.win98.shutdown,
    logoffSound: OS_SOUNDS.win98.logoff,
    // No Windows 98/2000 UI sounds in the reference set; keep them silent.
    uiSounds: {
      menuOpen: '',
      menuClose: '',
      menuHover: '',
      launchApp: '',
      minimize: '',
      restore: '',
      error: '',
    },
  },
  win2000: {
    // Windows 2000 artwork first; any role the 2000 set does not cover falls back to
    // the Windows 98 set, never to the XP artwork of the shared base.
    ...WIN98_ICON_ASSETS,
    ...WIN2000_ICON_ASSETS,
    // The flag on the taskbar button is the same logo in both classic skins; the 2000
    // start.png carries a baked-in localised label, so it is not used.
    startButtonIcon: win98StartIcon,
    startMenuSidebar: win2000SideBar,
    startMenuSeparator: win2000MenuSeparator,
    startMenuArrow: win2000MenuArrow,
    taskbarTile: win2000TaskbarTile,
    // Game icons are theme-neutral; Win2000 has its own asset object, so it lists them explicitly.
    snakeIcon: snakeIconAsset,
    memoryIcon: memoryIconAsset,
    loopsIcon,
    // No 2000 Pinball art in the set yet; XP art is used until it is sourced.
    pinballIcon: pinballIconWebos,
    startupSound: OS_SOUNDS.win2000.startup,
    shutdownSound: OS_SOUNDS.win2000.shutdown,
    // No separate logoff sound in the reference set.
    logoffSound: '',
    // No Windows 98/2000 UI sounds in the reference set; keep them silent.
    uiSounds: {
      menuOpen: '',
      menuClose: '',
      menuHover: '',
      launchApp: '',
      minimize: '',
      restore: '',
      error: '',
    },
    startMenuIcons: {},
    placesIcons: { ...WIN2000_ICON_ASSETS.placesIcons },
  },
};