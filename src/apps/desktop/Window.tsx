/**
 * Универсальный компонент Window для всех тем
 * Поддерживает: драг, ресайз, минимизацию, максимизацию
 */

import { useCallback, useState, useRef, useEffect, ReactNode } from 'react';
import { useApp } from '../../contexts/useApp';
import { getWindowChromeSkin } from '../../shells/desktop/runtime/windowChromeSkin';

interface WindowProps {
  id: string;
  title: string;
  icon?: string;
  children: ReactNode;
  initialX: number;
  initialY: number;
  onClose: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onRestore?: () => void;
  onFocus?: () => void;
  onDragEnd?: (position: { x: number; y: number }) => void;
  onResizeEnd?: (size: { width: number; height: number }) => void;
  resizable?: boolean;
  width?: number;
  height?: number;
  minimized?: boolean;
  maximized?: boolean;
  zIndex?: number;
  focused?: boolean;
}

export function Window({
  title,
  icon,
  children,
  initialX,
  initialY,
  onClose,
  onMinimize,
  onMaximize,
  onRestore,
  onFocus,
  onDragEnd,
  onResizeEnd,
  resizable = true,
  width = 600,
  height = 400,
  minimized = false,
  maximized = false,
  zIndex = 50,
  focused = true,
  id
}: WindowProps) {
  const { theme } = useApp();
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [savedPosition, setSavedPosition] = useState({ x: initialX, y: initialY });
  const [savedSize, setSavedSize] = useState({ width, height });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string | null>(null);
  const latestPosition = useRef({ x: initialX, y: initialY });
  const latestSize = useRef({ width, height });
  const savedPositionRef = useRef({ x: initialX, y: initialY });
  const savedSizeRef = useRef({ width, height });
  const didDrag = useRef(false);
  const didResize = useRef(false);

  useEffect(() => {
    savedPositionRef.current = savedPosition;
  }, [savedPosition]);

  useEffect(() => {
    savedSizeRef.current = savedSize;
  }, [savedSize]);

  useEffect(() => {
    if (maximized) {
      const positionToRestore = latestPosition.current;
      const sizeToRestore = latestSize.current;
      savedPositionRef.current = positionToRestore;
      savedSizeRef.current = sizeToRestore;
      setSavedPosition(positionToRestore);
      setSavedSize(sizeToRestore);
      setPosition({ x: 0, y: 0 });
      latestPosition.current = { x: 0, y: 0 };
    } else {
      const positionToRestore = savedPositionRef.current;
      setPosition(positionToRestore);
      latestPosition.current = positionToRestore;
    }
  }, [maximized]);

  const currentWidth = maximized ? window.innerWidth : savedSize.width;
  const currentHeight = maximized ? window.innerHeight - 30 : savedSize.height;

  // App windows own their pointer interactions; the OS desktop context menu is desktop-only.
  const handleWindowContextMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (onFocus) onFocus();
    if (maximized || minimized) return;
    if (!windowRef.current) return;

    const target = e.target as HTMLElement;
    if (target.closest('.window-resize-handle')) return;

    const rect = windowRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsDragging(true);
  };

  const handleResizeStart = (e: React.MouseEvent, direction: string) => {
    if (!resizable) return;
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && !maximized && !minimized) {
      const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - currentWidth));
      const newY = Math.max(0, Math.min(e.clientY - dragOffset.y, window.innerHeight - 30 - currentHeight));
      setPosition({
        x: newX,
        y: newY,
      });
      latestPosition.current = { x: newX, y: newY };
      didDrag.current = true;
      if (!maximized) {
        const nextPosition = { x: newX, y: newY };
        savedPositionRef.current = nextPosition;
        setSavedPosition(nextPosition);
      }
    } else if (isResizing && !maximized && !minimized && resizable) {
      let newWidth = savedSize.width;
      let newHeight = savedSize.height;

      if (resizeDirection?.includes('e')) {
        newWidth = Math.max(200, e.clientX - position.x);
      }
      if (resizeDirection?.includes('s')) {
        newHeight = Math.max(100, e.clientY - position.y);
      }

      const nextSize = { width: newWidth, height: newHeight };
      savedSizeRef.current = nextSize;
      setSavedSize(nextSize);
      latestSize.current = nextSize;
      didResize.current = true;
    }
  }, [currentHeight, currentWidth, dragOffset, isDragging, isResizing, maximized, minimized, position, resizable, resizeDirection, savedSize]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeDirection(null);
    if (didDrag.current && onDragEnd) {
      onDragEnd({ ...latestPosition.current });
    }
    if (didResize.current && onResizeEnd) {
      onResizeEnd({ ...latestSize.current });
    }
    didDrag.current = false;
    didResize.current = false;
  }, [onDragEnd, onResizeEnd]);

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [handleMouseMove, handleMouseUp, isDragging, isResizing]);

  const handleMinimize = () => {
    if (onMinimize) onMinimize();
  };

  const handleMaximize = () => {
    if (id === 'app:loops' && !maximized) return;
    if (maximized && onRestore) {
      onRestore();
    } else if (onMaximize) {
      onMaximize();
    }
  };

  const windowSkin = getWindowChromeSkin(theme);
  const isModernIosWindow = theme.startsWith('ios-') && theme !== 'ios-5';
  const isXpFamily = theme !== 'win-98';

  if (minimized) {
    return null;
  }

  // Winamp owns its classic independent windows and drag handles; skip OS chrome,
  // but retain an OS-focus boundary so app-level keyboard shortcuts only run
  // while this desktop window is the active application.
  if (id === 'app:winamp') {
    return (
      <div
        className="winamp-os-window"
        data-os-window-active={focused ? 'true' : 'false'}
        style={{ display: 'contents' }}
        onMouseDownCapture={() => onFocus?.()}
      >
        {children}
      </div>
    );
  }

  // XP/Vista/7/WebOS family styles
  if (isXpFamily) {
    const xpClasses = [
      'absolute flex flex-col xp-window os-window',
      windowSkin.className,
      maximized ? 'xp-window--maximized' : '',
      focused ? 'xp-window--active' : 'xp-window--inactive os-window--inactive',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        ref={windowRef}
        {...windowSkin.dataAttributes}
        className={xpClasses}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: `${currentWidth}px`,
          height: `${currentHeight}px`,
          zIndex,
        }}
        onMouseDownCapture={() => {
          if (onFocus) onFocus();
        }}
        onContextMenu={handleWindowContextMenu}
      >
        <div className="xp-window__frame">
          <div 
            className="xp-titlebar cursor-move select-none os-titlebar" 
            onMouseDown={handleMouseDown}
            onDoubleClick={handleMaximize}
          >
            <div className="xp-titlebar__title os-titlebar-title">
              {icon && <img src={icon} alt="" className="xp-titlebar__icon" />}
              <span>{title}</span>
            </div>
            <div className="xp-titlebar__controls os-titlebar-controls">
              <button
                type="button"
                onMouseDown={(event) => event.stopPropagation()}
                onClick={handleMinimize}
                className="xp-titlebar__button xp-titlebar__button--minimize"
                aria-label="Minimize"
              />
              <button
                type="button"
                onMouseDown={(event) => event.stopPropagation()}
                onClick={handleMaximize}
                disabled={id === 'app:loops' && !maximized}
                className={`xp-titlebar__button ${maximized ? 'xp-titlebar__button--restore' : 'xp-titlebar__button--maximize'}`}
                aria-label={maximized ? 'Restore' : 'Maximize'}
              />
              <button
                type="button"
                onMouseDown={(event) => event.stopPropagation()}
                onClick={onClose}
                className="xp-titlebar__button xp-titlebar__button--close"
                aria-label="Close"
              />
            </div>
          </div>

          <div className="xp-window__content xp-window__content--plain os-window-body">
            <div className="xp-window__surface">{children}</div>
            {isModernIosWindow && (
              <button
                type="button"
                className="ios-window-home-indicator"
                aria-label="Return to Home Screen"
                onMouseDown={(event) => event.stopPropagation()}
                onClick={onClose}
              >
                <span />
              </button>
            )}
          </div>
        </div>

        {!maximized && resizable && (
          <>
            <div
              className="xp-resize xp-resize--se window-resize-handle"
              onMouseDown={(e) => handleResizeStart(e, 'se')}
            />
            <div
              className="xp-resize xp-resize--e window-resize-handle"
              onMouseDown={(e) => handleResizeStart(e, 'e')}
            />
            <div
              className="xp-resize xp-resize--s window-resize-handle"
              onMouseDown={(e) => handleResizeStart(e, 's')}
            />
          </>
        )}
      </div>
    );
  }

  // Windows 98 styles
  const win98Classes = [
    'absolute win98-window os-window',
    windowSkin.className,
    focused ? 'win98-window--active' : 'win98-window--inactive os-window--inactive',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={windowRef}
      {...windowSkin.dataAttributes}
      className={win98Classes}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${currentWidth}px`,
        height: `${currentHeight}px`,
        zIndex,
      }}
      onMouseDownCapture={() => {
        if (onFocus) onFocus();
      }}
      onContextMenu={handleWindowContextMenu}
    >
      <div className="win98-titlebar cursor-move select-none os-titlebar" onMouseDown={handleMouseDown}>
        {icon && <img src={icon} alt="" className="win98-titlebar__icon" />}
        <span className="win98-titlebar__title os-titlebar-title">{title}</span>
        <div className="win98-titlebar__controls os-titlebar-controls">
          <button
            onClick={handleMinimize}
            className="win98-control-button win98-control-button--minimize os-button"
            aria-label="Minimize"
          />
          <button
            onClick={handleMaximize}
            disabled={id === 'app:loops' && !maximized}
            className={`win98-control-button os-button ${maximized ? 'win98-control-button--restore' : 'win98-control-button--maximize'}`}
            aria-label={maximized ? 'Restore' : 'Maximize'}
          />
          <button
            onClick={onClose}
            className="win98-control-button win98-control-button--close os-button"
            aria-label="Close"
          />
        </div>
      </div>

      <div className="win98-window__content win98-window__content--plain os-window-body">{children}</div>

      {!maximized && resizable && (
        <div
          className="win98-resize-handle"
          onMouseDown={(e) => handleResizeStart(e, 'se')}
        />
      )}
    </div>
  );
}

