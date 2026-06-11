import type { Track } from '../types/timeline';
import type { EditorState } from './types';

const DEFAULT_TRACKS: Track[] = [
  { id: 'video-1', kind: 'video', label: 'Video 1', clips: [] },
  { id: 'audio-1', kind: 'audio', label: 'Voice 1', clips: [] },
];

export const initialEditorState: EditorState = {
  assets: {},
  project: {
    fps: 30,
    width: 1920,
    height: 1080,
    durationInFrames: 1,
    tracks: DEFAULT_TRACKS,
  },
  currentFrame: 0,
  isPlaying: false,
  selectedClipId: null,
  compositionPreviewOpen: false,
};
