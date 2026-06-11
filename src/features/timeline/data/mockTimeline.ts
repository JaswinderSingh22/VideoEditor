import type { TimelineProject } from '../../../types/timeline';
import { secondsToFrames } from '../utils/timelineMath';

const FPS = 30;

function clip(
  id: string,
  trackId: string,
  assetId: string,
  startSeconds: number,
  durationSeconds: number,
) {
  return {
    id,
    trackId,
    assetId,
    startFrame: secondsToFrames(startSeconds, FPS),
    durationInFrames: secondsToFrames(durationSeconds, FPS),
    trimStartFrame: 0,
  };
}

export const MOCK_TIMELINE: TimelineProject = {
  fps: FPS,
  width: 1080,
  height: 1920,
  durationInFrames: secondsToFrames(47, FPS),
  tracks: [
    {
      id: 'track-video-1',
      kind: 'video',
      label: 'Video 1',
      clips: [
        clip('v1', 'track-video-1', 'asset-video', 0, 5.5),
        clip('v2', 'track-video-1', 'asset-video', 5.5, 3.5),
        clip('v3', 'track-video-1', 'asset-video', 9, 4),
        clip('v4', 'track-video-1', 'asset-video', 13, 4.5),
        clip('v5', 'track-video-1', 'asset-video', 17.5, 3.5),
        clip('v6', 'track-video-1', 'asset-video', 21, 4),
        clip('v7', 'track-video-1', 'asset-video', 25, 4),
        clip('v8', 'track-video-1', 'asset-video', 29, 4),
        clip('v9', 'track-video-1', 'asset-video', 33, 4),
        clip('v10', 'track-video-1', 'asset-video', 37, 4),
        clip('v11', 'track-video-1', 'asset-video', 41, 4),
      ],
    },
    {
      id: 'track-voice-1',
      kind: 'audio',
      label: 'Voice 1',
      clips: [clip('a1', 'track-voice-1', 'asset-voice', 0, 47)],
    },
  ],
};

export const MOCK_SELECTED_CLIP_ID = 'v4';
