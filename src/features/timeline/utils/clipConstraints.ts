import type { TimelineClip } from '../../../types/timeline';

export const MIN_CLIP_DURATION_FRAMES = 1;

export type ClipBounds = {
  startFrame: number;
  trimStartFrame: number;
  durationInFrames: number;
};

export function validateClipBounds(
  bounds: ClipBounds & {
    assetDurationFrames: number;
    minDuration?: number;
  },
): ClipBounds {
  const minDuration = bounds.minDuration ?? MIN_CLIP_DURATION_FRAMES;
  const assetDurationFrames = Math.max(bounds.assetDurationFrames, minDuration);

  const startFrame = Math.max(0, Math.round(bounds.startFrame));
  let trimStartFrame = Math.max(0, Math.round(bounds.trimStartFrame));
  let durationInFrames = Math.max(
    minDuration,
    Math.round(bounds.durationInFrames),
  );

  if (trimStartFrame >= assetDurationFrames) {
    trimStartFrame = Math.max(0, assetDurationFrames - minDuration);
  }

  const maxDuration = assetDurationFrames - trimStartFrame;
  durationInFrames = Math.min(durationInFrames, maxDuration);
  durationInFrames = Math.max(durationInFrames, minDuration);

  return {
    startFrame,
    trimStartFrame,
    durationInFrames,
  };
}

export function computeMoveStartFrame(
  originStartFrame: number,
  deltaFrames: number,
): number {
  return Math.max(0, Math.round(originStartFrame + deltaFrames));
}

export function computeResizeRight(
  clip: ClipBounds,
  deltaFrames: number,
  assetDurationFrames: number,
): ClipBounds {
  return validateClipBounds({
    startFrame: clip.startFrame,
    trimStartFrame: clip.trimStartFrame,
    durationInFrames: clip.durationInFrames + deltaFrames,
    assetDurationFrames,
  });
}

export function computeResizeLeft(
  clip: ClipBounds,
  deltaFrames: number,
  assetDurationFrames: number,
): ClipBounds {
  return validateClipBounds({
    startFrame: clip.startFrame + deltaFrames,
    trimStartFrame: clip.trimStartFrame + deltaFrames,
    durationInFrames: clip.durationInFrames - deltaFrames,
    assetDurationFrames,
  });
}

export function getClipBounds(clip: TimelineClip): ClipBounds {
  return {
    startFrame: clip.startFrame,
    trimStartFrame: clip.trimStartFrame,
    durationInFrames: clip.durationInFrames,
  };
}
