import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECT_PLAYLIST } from '../mediaplayer/playlist';
import { winampController } from '../../system/audio/winampController';
import loopsIconUrl from './assets/favicon.ico';
import chpokSoundUrl from './assets/chpok.mp3';
import './loops.css';
import { LOOP_VISUALIZER, selectFlashIndices } from './loopVisualizer';

// Default 0chan logo pattern (12 columns x 18 rows)
const PATTERN_0CHAN = {
  name: '0chan',
  x: 12,
  y: 18,
  pattern:
    '009999999900' +
    '099999999990' +
    '991111111999' +
    '991111119999' +
    '991111199199' +
    '991111199199' +
    '991111991199' +
    '991111991199' +
    '991119911199' +
    '991119911199' +
    '991199111199' +
    '991199111199' +
    '991991111199' +
    '991991111199' +
    '999911111199' +
    '999111111199' +
    '099999999990' +
    '009999999900',
};

// Im Blue pattern (12 columns x 18 rows)
const PATTERN_IM_BLUE = {
  name: 'Im Blue',
  x: 12,
  y: 18,
  pattern:
    '00cccccccc00' +
    '0cccccccccc0' +
    'cc4444444ccc' +
    'cc444444cccc' +
    'cc44444cc4cc' +
    'cc44444cc4cc' +
    'cc4444cc44cc' +
    'cc4444cc44cc' +
    'cc444cc444cc' +
    'cc444cc444cc' +
    'cc44cc4444cc' +
    'cc44cc4444cc' +
    'cc4cc44444cc' +
    'cc4cc44444cc' +
    'cccc444444cc' +
    'ccc4444444cc' +
    '0cccccccccc0' +
    '00cccccccc00',
};

// Cyber Matrix pattern
const PATTERN_CYBER = {
  name: 'Matrix',
  x: 12,
  y: 18,
  pattern:
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909' +
    '909090909090' +
    '090909090909',
};

const COLOR_NAMES = ['void', 'green', 'yellow', 'orange', 'blue', 'crimson', 'violet', 'mono'];

function getCellColorClass(code: string): string {
  const val = parseInt(code, 16);
  if (isNaN(val) || val === 0 || val === 8) return 'loop-cell--void';
  const isLit = val >= 8;
  const colorIndex = isLit ? val - 8 : val;
  const colorName = COLOR_NAMES[colorIndex] ?? 'mono';
  return `loop-cell--${isLit ? 'lit' : 'dim'}-${colorName}`;
}

export function LoopsApp() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const barsRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const [trackIndex, setTrackIndex] = useState(() => winampController.getState().trackIndex);
  const [isPlaying, setIsPlaying] = useState(() => winampController.getState().isPlaying);
  const [activePattern, setActivePattern] = useState(PATTERN_0CHAN);
  const [cells, setCells] = useState<string[]>(() => PATTERN_0CHAN.pattern.split(''));
  const cellRefs = useRef<Array<HTMLDivElement | null>>([]);
  const flashAnimations = useRef(new Map<number, Animation>());
  const chpokRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PROJECT_PLAYLIST[trackIndex] ?? PROJECT_PLAYLIST[0];

  useEffect(() => winampController.subscribe((state) => {
    setTrackIndex(state.trackIndex);
    setIsPlaying(state.isPlaying);
  }), []);

  const initWebAudio = useCallback(() => {
    const sharedAudio = winampController.getWebAudio();
    audioCtxRef.current = sharedAudio.ctx;
    if (!sharedAudio.ctx || analyserRef.current) return;
    const tap = winampController.getVisualizerAudioNode();
    if (!tap) return;
    const analyser = sharedAudio.ctx.createAnalyser();
    analyser.fftSize = LOOP_VISUALIZER.fftSize;
    analyser.smoothingTimeConstant = LOOP_VISUALIZER.smoothing;
    analyser.minDecibels = LOOP_VISUALIZER.minDecibels;
    analyser.maxDecibels = LOOP_VISUALIZER.maxDecibels;
    tap.connect(analyser);
    analyserRef.current = analyser;
  }, []);

  useEffect(() => {
    initWebAudio();
    const animations = flashAnimations.current;
    return () => {
      const analyser = analyserRef.current;
      if (analyser) {
        try { winampController.getVisualizerAudioNode()?.disconnect(analyser); } catch { /* already disconnected */ }
        analyser.disconnect();
        analyserRef.current = null;
      }
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      chpokRef.current?.pause();
      chpokRef.current = null;
    };
  }, [initWebAudio]);

  const playChpok = useCallback(() => {
    try {
      const snd = chpokRef.current ?? new Audio(chpokSoundUrl);
      chpokRef.current = snd;
      snd.currentTime = 0;
      snd.volume = 0.35;
      void snd.play().catch(() => undefined);
    } catch {
      // Audio playback might be prevented by browser policy
    }
  }, []);

  const togglePlay = useCallback(async () => {
    if (winampController.getState().isPlaying) {
      winampController.pause();
      return;
    }

    initWebAudio();
    if (audioCtxRef.current?.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    await winampController.play();
  }, [initWebAudio]);

  const nextTrack = useCallback(() => winampController.next(), []);
  const prevTrack = useCallback(() => winampController.prev(), []);
  const randomTrack = useCallback(() => winampController.randomTrack(), []);

  // When pattern changes
  const applyPattern = (p: typeof PATTERN_0CHAN) => {
    setActivePattern(p);
    setCells(p.pattern.split(''));
  };

  // Original 0chan behavior: a cell is busy for its 300 ms flash.
  const flashCell = useCallback((index: number) => {
    const cell = cellRefs.current[index];
    if (!cell || flashAnimations.current.has(index)) return;
    const color = getComputedStyle(cell).getPropertyValue('--loop-flash-color').trim();
    if (!color || color === 'transparent') return;
    const spread = cell.dataset.lit === 'true' ? 10 : 8;
    const animation = cell.animate([
      { background: color, boxShadow: `0 0 2px 2px ${color}, 0 0 ${spread}px ${spread}px ${color}` },
      { boxShadow: '0 0 0 0 transparent' },
    ], { duration: LOOP_VISUALIZER.flashMs, easing: 'ease-out' });
    flashAnimations.current.set(index, animation);
    const release = () => {
      if (flashAnimations.current.get(index) === animation) flashAnimations.current.delete(index);
    };
    animation.onfinish = release;
    animation.oncancel = release;
  }, []);

  useEffect(() => {
    const animations = flashAnimations.current;
    animations.forEach((animation) => animation.cancel());
    animations.clear();
  }, [activePattern]);

  useEffect(() => {
    let frame = 0;
    const samples = new Uint8Array(LOOP_VISUALIZER.fftSize);
    const activeCount = cells.filter((code) => code !== '0' && code !== '8').length;

    const color = activePattern.name === 'Im Blue' ? '#49b6c7' : '#59c44d';
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const bars = barsRef.current;
    const barsContext = bars?.getContext('2d');
    if (bars && barsContext) barsContext.clearRect(0, 0, bars.width, bars.height);
    const render = () => {
      const analyser = analyserRef.current;
      if (canvas && ctx && analyser && isPlaying && document.visibilityState === 'visible') {
        // Read a complete FFT-sized time-domain buffer, not the Winamp 64-point tap.
        analyser.getByteTimeDomainData(samples);
        // Keep the original threshold and sampling stride. Only grid indices exist.
        for (const index of selectFlashIndices(samples, cells.length, activeCount)) flashCell(index);
        if (bars && barsContext) {
          barsContext.clearRect(0, 0, bars.width, bars.height);
          barsContext.fillStyle = color;
          // Native reference uses 2 px bars every 4 px on an 850 × 240 surface.
          for (let i = 0; i * 4 < bars.width; i++) {
            const height = bars.height * samples[i] / 256;
            barsContext.fillRect(i * 4, Math.ceil(bars.height - height), 2, height);
          }
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < samples.length; i++) {
          const x = i * (canvas.width - 1) / (samples.length - 1);
          const y = (samples[i] / 256) * (canvas.height - 2) + 1;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      frame = requestAnimationFrame(render);
    };
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#223820';
      ctx.fillRect(0, canvas.height / 2, canvas.width, 1);
    }
    if (isPlaying) {
      initWebAudio();
      frame = requestAnimationFrame(render);
    }
    return () => cancelAnimationFrame(frame);
  }, [activePattern, cells, flashCell, initWebAudio, isPlaying]);


  return (
    <div className="loop-app-container">
      {/* Header */}
      <div className="loop-header">
        <div className="loop-logo-badge">
          <img src={loopsIconUrl} alt="Loops" />
          <span>LOOPS</span>
        </div>

        <div className="loop-track-card">
          <span className="loop-track-title">
            {trackIndex + 1}. {currentTrack.artist} - {currentTrack.title}
          </span>
          <span className="loop-track-status">
            {isPlaying ? '● PLAYING' : '■ PAUSED'}
          </span>
        </div>
      </div>

      {/* Nullgrid of dancing squares */}
      <div className="loop-grid-wrapper">
        <div className="loop-pixel-stage">
          <canvas ref={barsRef} className="loop-spectrum-bars" width={850} height={240} aria-hidden="true" />
          <div className="loop-spectrum-shadow" aria-hidden="true" />
        <div
          className="loop-nullgrid"
          style={{
            gridTemplateColumns: `repeat(${activePattern.x}, var(--loop-cell-size))`,
            gridTemplateRows: `repeat(${activePattern.y}, var(--loop-cell-size))`,
          }}
        >
          {cells.map((code, idx) => {
            const colorClass = getCellColorClass(code);
            return (
              <div
                key={idx}
                ref={(node) => { cellRefs.current[idx] = node; }}
                className={`loop-cell ${colorClass}`}
                data-lit={parseInt(code, 16) >= 8}
                onPointerEnter={() => flashCell(idx)}
                onPointerDown={() => { flashCell(idx); playChpok(); }}
              />
            );
          })}
        </div>

        </div>
        {/* Real-time Oscilloscope Waveform Canvas */}
        <canvas ref={canvasRef} className="loop-waveform-canvas" width={850} height={96} />
      </div>

      {/* Toolbar & Controls */}
      <div className="loop-toolbar">
        <div className="loop-buttons-row">
          <button type="button" className="loop-btn" onClick={prevTrack} title="Previous Loop">
            |◀
          </button>
          <button
            type="button"
            className="loop-btn loop-btn--primary"
            onClick={togglePlay}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? '❚❚ PAUSE' : '▶ PLAY'}
          </button>
          <button type="button" className="loop-btn" onClick={nextTrack} title="Next Loop">
            ▶|
          </button>
          <button type="button" className="loop-btn" onClick={randomTrack} title="Random Loop">
            🎲 RANDOM
          </button>
        </div>

        <div className="loop-presets-row">
          <span style={{ color: '#888', marginRight: '4px' }}>Pattern:</span>
          <button
            type="button"
            className={`loop-preset-btn ${activePattern.name === '0chan' ? 'is-active' : ''}`}
            onClick={() => applyPattern(PATTERN_0CHAN)}
          >
            0chan Zero
          </button>
          <button
            type="button"
            className={`loop-preset-btn ${activePattern.name === 'Im Blue' ? 'is-active' : ''}`}
            onClick={() => applyPattern(PATTERN_IM_BLUE)}
          >
            Im Blue
          </button>
          <button
            type="button"
            className={`loop-preset-btn ${activePattern.name === 'Matrix' ? 'is-active' : ''}`}
            onClick={() => applyPattern(PATTERN_CYBER)}
          >
            Matrix
          </button>
        </div>
      </div>


    </div>
  );
}
