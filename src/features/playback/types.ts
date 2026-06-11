import type { MediaAsset } from '../../types/media';
import type { TimelineClip, TrackKind } from '../../types/timeline';

export type ActiveClipState = {
  clip: TimelineClip;
  asset: MediaAsset;
  trackId: string;
  trackKind: TrackKind;
  clipLocalFrame: number;
  clipLocalSeconds: number;
  sourceFrame: number;
  sourceSeconds: number;
};

export type PlaybackSnapshot = {
  globalFrame: number;
  globalSeconds: number;
  activeClips: ActiveClipState[];
  activeVideoClip: ActiveClipState | null;
  activeAudioClips: ActiveClipState[];
};
