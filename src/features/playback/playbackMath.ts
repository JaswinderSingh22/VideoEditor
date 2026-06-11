import type { TimelineClip } from '../../types/timeline';

export function isClipActiveAtFrame(
  clip: TimelineClip,
  globalFrame: number,
): boolean {
  return (
    globalFrame >= clip.startFrame &&
    globalFrame < clip.startFrame + clip.durationInFrames
  );
}

export function getClipLocalFrame(
  clip: TimelineClip,
  globalFrame: number,
): number | null {
  if (!isClipActiveAtFrame(clip, globalFrame)) {
    return null;
  }

  return globalFrame - clip.startFrame;
}

export function getSourceFrame(
  clip: TimelineClip,
  globalFrame: number,
): number | null {
  const clipLocalFrame = getClipLocalFrame(clip, globalFrame);

  if (clipLocalFrame === null) {
    return null;
  }

  return clip.trimStartFrame + clipLocalFrame;
}

export function clampFrame(frame: number, durationInFrames: number): number {
  const maxFrame = Math.max(durationInFrames - 1, 0);

  return Math.min(Math.max(Math.floor(frame), 0), maxFrame);
}
