export type TimelineClip = {
  id: string;
  assetId: string;
  trackId: string;
  startFrame: number;
  durationInFrames: number;
  trimStartFrame: number;
  muted?: boolean;
};

export type TrackKind = 'video' | 'audio';

export type Track = {
  id: string;
  kind: TrackKind;
  label: string;
  clips: TimelineClip[];
};

export type TimelineProject = {
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  tracks: Track[];
};
