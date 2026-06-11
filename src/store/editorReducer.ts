import { createClipFromAsset } from '../features/timeline/utils/createClipFromAsset';
import { validateClipBounds } from '../features/timeline/utils/clipConstraints';
import {
  getNextClipStartFrame,
  getTrackForMediaKind,
} from '../features/timeline/utils/trackPlacement';
import {
  computeProjectDuration,
  secondsToFrames,
} from '../features/timeline/utils/timelineMath';
import { initialEditorState } from './initialState';
import type { EditorAction, EditorState } from './types';
import type { TimelineClip } from '../types/timeline';

function findClip(
  state: EditorState,
  clipId: string,
): { clip: TimelineClip; trackId: string } | null {
  for (const track of state.project.tracks) {
    const clip = track.clips.find((item) => item.id === clipId);

    if (clip) {
      return { clip, trackId: track.id };
    }
  }

  return null;
}

function withUpdatedDuration(state: EditorState): EditorState {
  const durationInFrames = computeProjectDuration(state.project);

  return {
    ...state,
    project: {
      ...state.project,
      durationInFrames,
    },
    currentFrame: Math.min(state.currentFrame, durationInFrames - 1),
  };
}

function removeClipsForAsset(state: EditorState, assetId: string): EditorState {
  return {
    ...state,
    project: {
      ...state.project,
      tracks: state.project.tracks.map((track) => ({
        ...track,
        clips: track.clips.filter((clip) => clip.assetId !== assetId),
      })),
    },
  };
}

export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  switch (action.type) {
    case 'ADD_ASSET': {
      return {
        ...state,
        assets: {
          ...state.assets,
          [action.asset.id]: action.asset,
        },
      };
    }

    case 'UPLOAD_MEDIA': {
      const { asset } = action;
      const track = getTrackForMediaKind(state.project, asset.kind);

      if (!track) {
        return state;
      }

      const startFrame = getNextClipStartFrame(track);
      const clip = createClipFromAsset(
        asset,
        track.id,
        startFrame,
        state.project.fps,
      );

      const projectUpdate =
        asset.kind === 'video' && asset.width && asset.height
          ? { width: asset.width, height: asset.height }
          : {};

      const nextState: EditorState = {
        ...state,
        assets: {
          ...state.assets,
          [asset.id]: asset,
        },
        project: {
          ...state.project,
          ...projectUpdate,
          tracks: state.project.tracks.map((currentTrack) =>
            currentTrack.id === track.id
              ? { ...currentTrack, clips: [...currentTrack.clips, clip] }
              : currentTrack,
          ),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'REMOVE_ASSET': {
      const asset = state.assets[action.assetId];
      if (asset) {
        URL.revokeObjectURL(asset.src);
      }

      const remainingAssets = { ...state.assets };
      delete remainingAssets[action.assetId];

      const withoutClips = removeClipsForAsset(
        { ...state, assets: remainingAssets },
        action.assetId,
      );

      const removedClipIds = state.project.tracks
        .flatMap((track) => track.clips)
        .filter((clip) => clip.assetId === action.assetId)
        .map((clip) => clip.id);

      return withUpdatedDuration({
        ...withoutClips,
        selectedClipId:
          state.selectedClipId && removedClipIds.includes(state.selectedClipId)
            ? null
            : state.selectedClipId,
      });
    }

    case 'ADD_CLIP': {
      const nextState: EditorState = {
        ...state,
        project: {
          ...state.project,
          tracks: state.project.tracks.map((track) =>
            track.id === action.clip.trackId
              ? { ...track, clips: [...track.clips, action.clip] }
              : track,
          ),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'MOVE_CLIP': {
      const nextState: EditorState = {
        ...state,
        project: {
          ...state.project,
          tracks: state.project.tracks.map((track) => ({
            ...track,
            clips: track.clips.map((clip) =>
              clip.id === action.clipId
                ? {
                    ...clip,
                    startFrame: Math.max(0, Math.round(action.startFrame)),
                  }
                : clip,
            ),
          })),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'UPDATE_CLIP': {
      const found = findClip(state, action.clipId);

      if (!found) {
        return state;
      }

      const asset = state.assets[found.clip.assetId];

      if (!asset) {
        return state;
      }

      const assetDurationFrames = secondsToFrames(
        asset.durationInSeconds,
        state.project.fps,
      );
      const bounds = validateClipBounds({
        startFrame: action.startFrame,
        trimStartFrame: action.trimStartFrame,
        durationInFrames: action.durationInFrames,
        assetDurationFrames,
      });

      const nextState: EditorState = {
        ...state,
        project: {
          ...state.project,
          tracks: state.project.tracks.map((track) => ({
            ...track,
            clips: track.clips.map((clip) =>
              clip.id === action.clipId ? { ...clip, ...bounds } : clip,
            ),
          })),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'TRIM_CLIP': {
      const nextState: EditorState = {
        ...state,
        project: {
          ...state.project,
          tracks: state.project.tracks.map((track) => ({
            ...track,
            clips: track.clips.map((clip) =>
              clip.id === action.clipId
                ? {
                    ...clip,
                    trimStartFrame: action.trimStartFrame,
                    durationInFrames: action.durationInFrames,
                  }
                : clip,
            ),
          })),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'REMOVE_CLIP': {
      const nextState: EditorState = {
        ...state,
        selectedClipId:
          state.selectedClipId === action.clipId ? null : state.selectedClipId,
        project: {
          ...state.project,
          tracks: state.project.tracks.map((track) => ({
            ...track,
            clips: track.clips.filter((clip) => clip.id !== action.clipId),
          })),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'SELECT_CLIP': {
      return {
        ...state,
        selectedClipId: action.clipId,
      };
    }

    case 'ADD_ASSET_TO_TIMELINE': {
      const asset = state.assets[action.assetId];

      if (!asset) {
        return state;
      }

      const track = getTrackForMediaKind(state.project, asset.kind);

      if (!track) {
        return state;
      }

      const startFrame =
        action.startFrame ?? getNextClipStartFrame(track);
      const clip = createClipFromAsset(
        asset,
        track.id,
        Math.max(0, startFrame),
        state.project.fps,
      );

      const projectUpdate =
        asset.kind === 'video' && asset.width && asset.height
          ? { width: asset.width, height: asset.height }
          : {};

      const nextState: EditorState = {
        ...state,
        selectedClipId: clip.id,
        project: {
          ...state.project,
          ...projectUpdate,
          tracks: state.project.tracks.map((currentTrack) =>
            currentTrack.id === track.id
              ? { ...currentTrack, clips: [...currentTrack.clips, clip] }
              : currentTrack,
          ),
        },
      };

      return withUpdatedDuration(nextState);
    }

    case 'TOGGLE_CLIP_MUTE': {
      return {
        ...state,
        project: {
          ...state.project,
          tracks: state.project.tracks.map((track) => ({
            ...track,
            clips: track.clips.map((clip) =>
              clip.id === action.clipId
                ? { ...clip, muted: !clip.muted }
                : clip,
            ),
          })),
        },
      };
    }

    case 'SET_COMPOSITION_PREVIEW_OPEN': {
      return {
        ...state,
        compositionPreviewOpen: action.open,
        isPlaying: action.open ? false : state.isPlaying,
      };
    }

    case 'SET_CURRENT_FRAME': {
      const maxFrame = Math.max(state.project.durationInFrames - 1, 0);

      return {
        ...state,
        currentFrame: Math.min(Math.max(action.frame, 0), maxFrame),
      };
    }

    case 'SET_IS_PLAYING': {
      return {
        ...state,
        isPlaying: action.isPlaying,
      };
    }

    default:
      return state;
  }
}

export { initialEditorState };
