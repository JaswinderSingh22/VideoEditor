import type { MediaKind } from '../../../types/media';
import type { TimelineProject, Track } from '../../../types/timeline';
import { getClipEndFrame } from './timelineMath';

export function getTrackForMediaKind(
  project: TimelineProject,
  kind: MediaKind,
): Track | undefined {
  const trackKind = kind === 'video' ? 'video' : 'audio';

  return project.tracks.find((track) => track.kind === trackKind);
}

export function getNextClipStartFrame(track: Track): number {
  if (track.clips.length === 0) {
    return 0;
  }

  return Math.max(...track.clips.map(getClipEndFrame));
}
