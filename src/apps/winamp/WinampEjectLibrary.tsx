import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import type { MediaTrack } from '../mediaplayer/playlist';
import { readEmbeddedAudioArtwork } from '../../system/audio/winampArtwork';
import './winampEject.css';

type Group = { key: string; label: string; tracks: MediaTrack[] };
type Props = { tracks: MediaTrack[]; onClose: () => void; onFile: () => void; onFolder: () => void; onStream: (url: string) => void; onOpenGroup: (ids: string[]) => void; colors?: CSSProperties };

function Tile({ group, onOpen }: { group: Group; onOpen: () => void }) {
  const [cover, setCover] = useState('');
  useEffect(() => {
    const abort = new AbortController();
    let objectUrl = '';
    setCover('');
    const load = async () => {
      for (const track of group.tracks) {
        if (abort.signal.aborted) return;
        try {
          const response = await fetch(track.src, { signal: abort.signal, headers: { Range: 'bytes=0-16777215' } });
          if (!response.ok) continue;
          const blob = await readEmbeddedAudioArtwork(await response.blob());
          if (abort.signal.aborted) return;
          if (!blob) continue;
          objectUrl = URL.createObjectURL(blob);
          setCover(objectUrl);
          return;
        } catch { if (abort.signal.aborted) return; }
      }
    };
    // Only load tiles when they enter the scroll viewport.
    const node = document.getElementById(group.key);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); void load(); }
    });
    if (node) observer.observe(node);
    return () => { observer.disconnect(); abort.abort(); if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [group]);
  return <button id={group.key} type="button" className="wa-eject-tile" onDoubleClick={onOpen} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); onOpen(); } }} title={group.label}>
    <span className="wa-eject-icon">{cover ? <img src={cover} alt="" /> : '♫'}</span>
    <span>{group.label}</span><small>{group.tracks.length} tracks</small>
  </button>;
}

export function WinampEjectLibrary({ tracks, onClose, onFile, onFolder, onStream, onOpenGroup, colors }: Props) {
  const [urlOpen, setUrlOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const groups = useMemo(() => {
    const map = new Map<string, Group>();
    for (const track of tracks) {
      const artist = track.artist || 'Unknown artist';
      const entries = [[JSON.stringify(['artist', artist]), artist]];
      if (track.album) entries.push([JSON.stringify(['album', artist, track.album]), artist + ' / ' + track.album]);
      for (const [key, label] of entries) {
        if (!map.has(key)) map.set(key, { key: 'wa-eject-' + encodeURIComponent(key), label, tracks: [] });
        map.get(key)!.tracks.push(track);
      }
    }
    return [...map.values()].sort((a, b) => a.label.localeCompare(b.label));
  }, [tracks]);
  return <section className="wa-eject-library" style={colors} aria-label="Winamp media library" onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } }}>
    <div className="wa-titlebar"><span className="wa-titlebar__title">WINAMP MEDIA LIBRARY</span><button type="button" className="wa-titlebar__btn" onClick={onClose} aria-label="Close library">×</button></div>
    <div className="wa-eject-actions">
      <button type="button" className="wa-eject-tile" onClick={onFile}><span className="wa-eject-icon">♫</span>Open file</button>
      <button type="button" className="wa-eject-tile" onClick={onFolder}><span className="wa-eject-icon">▰</span>Open folder</button>
      <button type="button" className="wa-eject-tile" onClick={() => setUrlOpen(v => !v)}><span className="wa-eject-icon">◎</span>Open URL</button>
    </div>
    {urlOpen && <form onSubmit={event => { event.preventDefault(); try { onStream(url.trim()); } catch (e) { setError(e instanceof Error ? e.message : 'Invalid URL'); } }}><input type="url" required value={url} onChange={event => { setUrl(event.target.value); setError(''); }} placeholder="https://…" aria-label="Stream URL" /><button type="submit">OPEN</button>{error && <div role="alert">{error}</div>}</form>}
    <div className="wa-eject-grid">{groups.map(group => <Tile key={group.key} group={group} onOpen={() => onOpenGroup(group.tracks.map(track => track.id))} />)}</div>
  </section>;
}
