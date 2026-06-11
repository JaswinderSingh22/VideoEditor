import type { MediaAsset } from '../../../types/media';
import type { TimelineClip } from '../../../types/timeline';
import { secondsToFrames } from './timelineMath';

export function createClipFromAsset(
  asset: MediaAsset,
  trackId: string,
  startFrame: number,
  fps: number,
): TimelineClip {
  return {
    id: crypto.randomUUID(),
    assetId: asset.id,
    trackId,
    startFrame,
    durationInFrames: secondsToFrames(asset.durationInSeconds, fps),
    trimStartFrame: 0,
  };
}
