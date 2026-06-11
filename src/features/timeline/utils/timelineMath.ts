import type { TimelineClip, TimelineProject } from '../../../types/timeline';

export function secondsToFrames(seconds: number, fps: number): number {
  return Math.round(seconds * fps);
}

export function framesToSeconds(frames: number, fps: number): number {
  return frames / fps;
}

export function formatTimecode(frames: number, fps: number): string {
  const totalSeconds = framesToSeconds(frames, fps);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const frameRemainder = frames % fps;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(frameRemainder).padStart(2, '0')}`;
}

export function formatDurationClock(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function framesToPixels(
  frames: number,
  fps: number,
  pixelsPerSecond: number,
): number {
  return framesToSeconds(frames, fps) * pixelsPerSecond;
}

export function pixelsToFrames(
  pixels: number,
  fps: number,
  pixelsPerSecond: number,
): number {
  return Math.round((pixels / pixelsPerSecond) * fps);
}

export function getClipEndFrame(clip: TimelineClip): number {
  return clip.startFrame + clip.durationInFrames;
}

export function computeProjectDuration(project: TimelineProject): number {
  let maxEnd = 1;

  for (const track of project.tracks) {
    for (const clip of track.clips) {
      maxEnd = Math.max(maxEnd, getClipEndFrame(clip));
    }
  }

  return maxEnd;
}
