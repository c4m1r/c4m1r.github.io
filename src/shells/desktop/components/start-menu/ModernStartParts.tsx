import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { startSearchText } from '../../../../i18n/startSearchStrings';
import { modernStartText } from '../../../../i18n/modernStartStrings';
import type { Language } from '../../../../i18n/translations';
import type { StartSearchHit } from '../../../../utils/fileSearch';
import { groupByLetter } from './modernStartData';
import type { Win7MenuEntry } from './startMenuWin7Lists';

/** Pieces shared by the Windows 10 and Windows 11 Start menus. Styles are in `modern-start.css`. */

/**
 * "Pin to Start" / "Unpin from Start", opened by right-clicking a tile, a pinned app or an All apps
 * row. Rendered through a portal straight onto `document.body` and positioned fixed at the click
 * point: the Start menu root has its own `backdrop-filter`, which (like `filter`) creates a new
 * containing block for `position: fixed` descendants, so without the portal the menu would be
 * placed relative to that blurred panel instead of the viewport and could land off-screen.
 */
export function PinContextMenu({ language, pinned, onTogglePin, onClose, x, y }: { language: Language; pinned: boolean; onTogglePin: () => void; onClose: () => void; x: number; y: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onClose();
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [onClose]);
  return createPortal(
    <div ref={ref} className="ms-popup ms-popup--ctx" role="menu" style={{ position: 'fixed', left: x, top: y, bottom: 'auto', right: 'auto', margin: 0 }}>
      <button type="button" role="menuitem" onClick={() => { onTogglePin(); onClose(); }}>
        {pinned ? modernStartText(language, 'unpinFromStart') : modernStartText(language, 'pinToStart')}
      </button>
    </div>,
    document.body,
  );
}

/** Optional pin/unpin wiring shared by rows that can be right-clicked to pin or unpin. */
export interface PinnableProps {
  language?: Language;
  pinned?: boolean;
  onTogglePin?: (id: string) => void;
}

export function AppRow({ entry, onActivate, onHover, language, pinned, onTogglePin }: { entry: Win7MenuEntry; onActivate: (entry: Win7MenuEntry) => void; onHover?: () => void } & PinnableProps) {
  const [menuAt, setMenuAt] = useState<{ x: number; y: number } | null>(null);
  const pinnable = Boolean(onTogglePin && language);
  return (
    <>
      <button
        type="button"
        className="ms-row"
        role="menuitem"
        onClick={() => onActivate(entry)}
        onMouseEnter={onHover}
        onContextMenu={pinnable ? (event) => { event.preventDefault(); setMenuAt({ x: event.clientX, y: event.clientY }); } : undefined}
      >
        <span className="ms-row__icon">{entry.icon ? <img src={entry.icon} alt="" /> : null}</span>
        <span className="ms-row__label">{entry.label}</span>
      </button>
      {menuAt && onTogglePin && language && (
        <PinContextMenu language={language} pinned={Boolean(pinned)} onTogglePin={() => onTogglePin(entry.id)} onClose={() => setMenuAt(null)} x={menuAt.x} y={menuAt.y} />
      )}
    </>
  );
}

/** Every program, grouped under its first letter. */
export function AlphaList({ apps, onActivate, onHover, language, pinnedIds, onTogglePin }: { apps: Win7MenuEntry[]; onActivate: (entry: Win7MenuEntry) => void; onHover?: () => void; language?: Language; pinnedIds?: string[]; onTogglePin?: (id: string) => void }) {
  return (
    <>
      {groupByLetter(apps).map((group) => (
        <div key={group.letter} className="ms-group">
          <div className="ms-letter">{group.letter}</div>
          {group.items.map((entry) => (
            <AppRow
              key={entry.id}
              entry={entry}
              onActivate={onActivate}
              onHover={onHover}
              language={language}
              pinned={pinnedIds?.includes(entry.id)}
              onTogglePin={onTogglePin}
            />
          ))}
        </div>
      ))}
    </>
  );
}

/** Search results: programs first, then files and folders. */
export function SearchResults({
  language,
  apps,
  files,
  onActivate,
  onOpenHit,
  onHover,
}: {
  language: Language;
  apps: Win7MenuEntry[];
  files: StartSearchHit[];
  onActivate: (entry: Win7MenuEntry) => void;
  onOpenHit: (hit: StartSearchHit) => void;
  onHover?: () => void;
}) {
  if (apps.length === 0 && files.length === 0) {
    return <div className="ms-empty">{startSearchText(language, 'noResults')}</div>;
  }
  return (
    <>
      {apps.length > 0 && (
        <div className="ms-group">
          <div className="ms-section">{startSearchText(language, 'programs')}</div>
          {apps.map((entry) => <AppRow key={entry.id} entry={entry} onActivate={onActivate} onHover={onHover} />)}
        </div>
      )}
      {files.length > 0 && (
        <div className="ms-group">
          <div className="ms-section">{startSearchText(language, 'files')}</div>
          {files.map((hit) => (
            <button key={hit.id} type="button" className="ms-row ms-row--file" role="menuitem" title={hit.path} onClick={() => onOpenHit(hit)} onMouseEnter={onHover}>
              <span className="ms-row__icon">{hit.icon ? <img src={hit.icon} alt="" /> : null}</span>
              <span className="ms-row__text">
                <span className="ms-row__label">{hit.name}</span>
                <span className="ms-row__sub">{hit.parentPath}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/** Small menu opened by the power and user buttons. */
export function PowerPopup({
  language,
  withShutdown,
  onCommand,
}: {
  language: Language;
  withShutdown: boolean;
  onCommand: (command: 'logoff' | 'shutdown') => void;
}) {
  return (
    <div className="ms-popup" role="menu">
      <button type="button" role="menuitem" onClick={() => onCommand('logoff')}>{modernStartText(language, 'signOut')}</button>
      {withShutdown && <button type="button" role="menuitem" onClick={() => onCommand('shutdown')}>{modernStartText(language, 'shutDown')}</button>}
    </div>
  );
}
