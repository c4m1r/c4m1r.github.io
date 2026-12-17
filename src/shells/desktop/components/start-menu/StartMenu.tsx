import { useApp } from '../../../../contexts/useApp';
import type { StartSearchHit } from '../../../../utils/fileSearch';
import { StartMenu98 } from './StartMenu98';
import { StartMenu7 } from './StartMenu7';
import { StartMenuXP } from './StartMenuXP';
import { StartMenu10 } from './StartMenu10';
import { StartMenu11 } from './StartMenu11';

export interface StartMenuProps {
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

export function StartMenu({ onClose, onLaunchApp, onOpenPath, onOpenFile, onSystemCommand, onHover, recentAppIds }: StartMenuProps) {
  const { theme } = useApp();

  if (theme === 'win-98' || theme === 'win2000') {
    return (
      <StartMenu98
        onClose={onClose}
        onLaunchApp={onLaunchApp}
        onOpenPath={onOpenPath}
        onSystemCommand={onSystemCommand}
        onHover={onHover}
      />
    );
  }

  if (theme === 'win10') {
    return <StartMenu10 onClose={onClose} onLaunchApp={onLaunchApp} onOpenPath={onOpenPath} onOpenFile={onOpenFile} onSystemCommand={onSystemCommand} onHover={onHover} recentAppIds={recentAppIds} />;
  }

  if (theme === 'win11') {
    return <StartMenu11 onClose={onClose} onLaunchApp={onLaunchApp} onOpenPath={onOpenPath} onOpenFile={onOpenFile} onSystemCommand={onSystemCommand} onHover={onHover} recentAppIds={recentAppIds} />;
  }

  if (theme === 'win7' || theme === 'vista') {
    return (
      <StartMenu7
        variant={theme === 'vista' ? 'vista' : 'win7'}
        onClose={onClose}
        onLaunchApp={onLaunchApp}
        onOpenPath={onOpenPath}
        onOpenFile={onOpenFile}
        onSystemCommand={onSystemCommand}
        onHover={onHover}
      />
    );
  }

  const appearance = theme === 'win-xp' ? 'win-xp' : 'webos';

  return (
    <StartMenuXP
      onClose={onClose}
      onLaunchApp={onLaunchApp}
      onOpenPath={onOpenPath}
      onSystemCommand={onSystemCommand}
      appearance={appearance}
      onHover={onHover}
    />
  );
}
