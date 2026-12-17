import { useApp } from '../../../contexts/useApp';
import type { StartSearchHit } from '../../../utils/fileSearch';
import { StartMenu } from './start-menu/StartMenu';
import { StartScreen8 } from './start-menu/StartScreen8';
import { AppleLauncherSurface } from './AppleLauncherSurface';
import { getStartMenuSurface } from '../runtime/startMenuSurface';

export interface DesktopStartMenuSurfaceProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchApp?: (appId: string) => void;
  onOpenPath?: (path: string) => void;
  /** Opens a file search result in its associated viewer, the same as double-clicking it in Explorer. */
  onOpenFile?: (item: StartSearchHit['item'], parentPath: string) => void;
  onSystemCommand?: (command: 'logoff' | 'shutdown') => void;
  onHover?: () => void;
  /** Recently launched app ids, most recent first; used by the Windows 10/11 Start menus' Most used/Recommended. */
  recentAppIds?: string[];
}

export function DesktopStartMenuSurface({
  isOpen,
  onClose,
  onLaunchApp,
  onOpenPath,
  onOpenFile,
  onSystemCommand,
  onHover,
  recentAppIds,
}: DesktopStartMenuSurfaceProps) {
  const { theme, language } = useApp();

  if (!isOpen) {
    return null;
  }

  if (theme === 'macos-26' || theme.startsWith('ios-')) {
    return (
      <AppleLauncherSurface
        onClose={onClose}
        onLaunchApp={onLaunchApp}
      />
    );
  }

  // Windows 8 has no Start menu: its Start button opens the tile dashboard, with the same entries and actions.
  if (theme === 'win8') {
    return (
      <StartScreen8
        onClose={onClose}
        onLaunchApp={onLaunchApp}
        onOpenPath={onOpenPath}
        onSystemCommand={onSystemCommand}
        onHover={onHover}
      />
    );
  }

  const surfaceInfo = getStartMenuSurface(theme, language);

  return (
    <div
      className={surfaceInfo.className}
      {...surfaceInfo.dataAttributes}
    >
      <StartMenu
        onClose={onClose}
        onLaunchApp={onLaunchApp}
        onOpenPath={onOpenPath}
        onOpenFile={onOpenFile}
        onSystemCommand={onSystemCommand}
        onHover={onHover}
        recentAppIds={recentAppIds}
      />
    </div>
  );
}
