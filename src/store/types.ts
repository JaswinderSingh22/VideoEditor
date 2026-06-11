import type { MediaAsset } from '../types/media';
import type { TimelineClip, TimelineProject } from '../types/timeline';

export type EditorState = {
  assets: Record<string, MediaAsset>;
  project: TimelineProject;
  currentFrame: number;
  isPlaying: boolean;
  selectedClipId: string | null;
  compositionPreviewOpen: boolean;
};

export type EditorAction =
  | { type: 'ADD_ASSET'; asset: MediaAsset }
  | { type: 'UPLOAD_MEDIA'; asset: MediaAsset }
  | { type: 'REMOVE_ASSET'; assetId: string }
  | { type: 'ADD_CLIP'; clip: TimelineClip }
  | { type: 'MOVE_CLIP'; clipId: string; startFrame: number }
  | {
      type: 'UPDATE_CLIP';
      clipId: string;
      startFrame: number;
      trimStartFrame: number;
      durationInFrames: number;
    }
  | {
      type: 'TRIM_CLIP';
      clipId: string;
      trimStartFrame: number;
      durationInFrames: number;
    }
  | { type: 'REMOVE_CLIP'; clipId: string }
  | { type: 'SELECT_CLIP'; clipId: string | null }
  | { type: 'ADD_ASSET_TO_TIMELINE'; assetId: string; startFrame?: number }
  | { type: 'TOGGLE_CLIP_MUTE'; clipId: string }
  | { type: 'SET_COMPOSITION_PREVIEW_OPEN'; open: boolean }
  | { type: 'SET_CURRENT_FRAME'; frame: number }
  | { type: 'SET_IS_PLAYING'; isPlaying: boolean };
