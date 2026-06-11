import type { PlayerRef } from '@remotion/player';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { useEditor } from '../../store';
import { PlaybackContext } from './playbackContext';

function clampFrame(frame: number, durationInFrames: number): number {
  const maxFrame = Math.max(durationInFrames - 1, 0);

  return Math.min(Math.max(Math.floor(frame), 0), maxFrame);
}

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const { dispatch, state } = useEditor();
  const playerRef = useRef<PlayerRef>(null);
  const isPlayingRef = useRef(state.isPlaying);
  const currentFrameRef = useRef(state.currentFrame);
  const projectRef = useRef(state.project);

  useEffect(() => {
    isPlayingRef.current = state.isPlaying;
    currentFrameRef.current = state.currentFrame;
    projectRef.current = state.project;
  }, [state.isPlaying, state.currentFrame, state.project]);

  const pause = useCallback(() => {
    isPlayingRef.current = false;
    dispatch({ type: 'SET_IS_PLAYING', isPlaying: false });
    playerRef.current?.pause();
  }, [dispatch]);

  const seek = useCallback(
    (frame: number) => {
      const clamped = clampFrame(frame, projectRef.current.durationInFrames);
      currentFrameRef.current = clamped;
      dispatch({ type: 'SET_CURRENT_FRAME', frame: clamped });
      playerRef.current?.pause();
      playerRef.current?.seekTo(clamped);
    },
    [dispatch],
  );

  const play = useCallback(() => {
    if (projectRef.current.durationInFrames <= 1) {
      return;
    }

    isPlayingRef.current = true;
    dispatch({ type: 'SET_IS_PLAYING', isPlaying: true });
    playerRef.current?.seekTo(currentFrameRef.current);
    playerRef.current?.play();
  }, [dispatch]);

  const togglePlayback = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
      return;
    }

    play();
  }, [pause, play]);

  const handleFrameUpdate = useCallback(
    (frame: number) => {
      if (!isPlayingRef.current) {
        return;
      }

      const clamped = clampFrame(frame, projectRef.current.durationInFrames);
      currentFrameRef.current = clamped;
      dispatch({ type: 'SET_CURRENT_FRAME', frame: clamped });
    },
    [dispatch],
  );

  const handlePlayerEnded = useCallback(() => {
    pause();
  }, [pause]);

  const value = useMemo(
    () => ({
      playerRef,
      play,
      pause,
      seek,
      togglePlayback,
      handleFrameUpdate,
      handlePlayerEnded,
    }),
    [
      play,
      pause,
      seek,
      togglePlayback,
      handleFrameUpdate,
      handlePlayerEnded,
    ],
  );

  return (
    <PlaybackContext.Provider value={value}>
      {children}
    </PlaybackContext.Provider>
  );
}
