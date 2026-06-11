import type { MediaAsset } from '../../types/media';
import type { TimelineProject } from '../../types/timeline';
import { framesToSeconds } from '../timeline/utils/timelineMath';
import { getClipLocalFrame, getSourceFrame } from './playbackMath';
import type { ActiveClipState, PlaybackSnapshot } from './types';

export function resolvePlaybackAtFrame(
  project: TimelineProject,
  assets: Record<string, MediaAsset>,
  globalFrame: number,
): PlaybackSnapshot {
  const { fps, tracks } = project;
  const activeClips: ActiveClipState[] = [];

  for (const track of tracks) {
    for (const clip of track.clips) {
      if (clip.muted) {
        continue;
      }

      const clipLocalFrame = getClipLocalFrame(clip, globalFrame);

      if (clipLocalFrame === null) {
        continue;
      }

      const asset = assets[clip.assetId];

      if (!asset) {
        continue;
      }

      const sourceFrame = getSourceFrame(clip, globalFrame);

      if (sourceFrame === null) {
        continue;
      }

      activeClips.push({
        clip,
        asset,
        trackId: track.id,
        trackKind: track.kind,
        clipLocalFrame,
        clipLocalSeconds: framesToSeconds(clipLocalFrame, fps),
        sourceFrame,
        sourceSeconds: framesToSeconds(sourceFrame, fps),
      });
    }
  }

  return {
    globalFrame,
    globalSeconds: framesToSeconds(globalFrame, fps),
    activeClips,
    activeVideoClip:
      activeClips.find((clip) => clip.trackKind === 'video') ?? null,
    activeAudioClips: activeClips.filter((clip) => clip.trackKind === 'audio'),
  };
}
