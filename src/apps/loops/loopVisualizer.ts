/** Reference parameters from 0chan's pages/index.js, implemented independently. */
export const LOOP_VISUALIZER = { fftSize: 2048, smoothing: 0.9, minDecibels: -100, maxDecibels: 0, threshold: 0.65, flashMs: 300 } as const;

export function selectFlashIndices(samples: Uint8Array, cellCount: number, activeCount: number, random = Math.random): number[] {
  const stride = Math.max(1, Math.floor(Math.sqrt(activeCount)));
  const result: number[] = [];
  for (let i = 0; i < Math.min(samples.length, cellCount); i += stride) {
    if (samples[i] / 256 <= LOOP_VISUALIZER.threshold) continue;
    const target = i + Math.floor(random() * stride);
    if (target < cellCount) result.push(target);
  }
  return result;
}
