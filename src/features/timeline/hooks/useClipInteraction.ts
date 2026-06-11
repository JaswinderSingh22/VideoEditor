import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { usePlayback } from '../../playback';
import { useEditor } from '../../../store';
import type { MediaAsset } from '../../../types/media';
import type { TimelineClip } from '../../../types/timeline';
import {
  computeMoveStartFrame,
  computeResizeLeft,
  computeResizeRight,
  getClipBounds,
} from '../utils/clipConstraints';
import { framesToPixels, pixelsToFrames, secondsToFrames } from '../utils/timelineMath';

type InteractionMode = 'move' | 'resize-left' | 'resize-right';

type InteractionState = {
  mode: InteractionMode;
  pointerId: number;
  startX: number;
  origin: ReturnType<typeof getClipBounds>;
  assetDurationFrames: number;
};

type UseClipInteractionOptions = {
  clip: TimelineClip;
  asset: MediaAsset;
  fps: number;
  pixelsPerSecond: number;
  onSelect?: () => void;
};

function applyClipVisual(
  element: HTMLElement,
  startFrame: number,
  durationInFrames: number,
  fps: number,
  pixelsPerSecond: number,
) {
  element.style.left = `${framesToPixels(startFrame, fps, pixelsPerSecond)}px`;
  element.style.width = `${framesToPixels(durationInFrames, fps, pixelsPerSecond)}px`;
}

export function useClipInteraction({
  clip,
  asset,
  fps,
  pixelsPerSecond,
  onSelect,
}: UseClipInteractionOptions) {
  const { dispatch } = useEditor();
  const { pause } = usePlayback();
  const clipRef = useRef<HTMLDivElement>(null);
  const interactionRef = useRef<InteractionState | null>(null);
  const clipIdRef = useRef(clip.id);
  const listenersRef = useRef<{
    move: (event: PointerEvent) => void;
    up: (event: PointerEvent) => void;
  } | null>(null);

  const fpsRef = useRef(fps);
  const pixelsPerSecondRef = useRef(pixelsPerSecond);

  useEffect(() => {
    fpsRef.current = fps;
    pixelsPerSecondRef.current = pixelsPerSecond;
    clipIdRef.current = clip.id;
  }, [clip.id, fps, pixelsPerSecond]);

  const assetDurationFrames = secondsToFrames(asset.durationInSeconds, fps);

  useLayoutEffect(() => {
    if (interactionRef.current || !clipRef.current) {
      return;
    }

    applyClipVisual(
      clipRef.current,
      clip.startFrame,
      clip.durationInFrames,
      fps,
      pixelsPerSecond,
    );
  }, [clip.startFrame, clip.durationInFrames, fps, pixelsPerSecond]);

  const clearInteraction = useCallback(() => {
    if (listenersRef.current) {
      window.removeEventListener('pointermove', listenersRef.current.move);
      window.removeEventListener('pointerup', listenersRef.current.up);
      listenersRef.current = null;
    }

    clipRef.current?.classList.remove('clip-block--interacting');
    interactionRef.current = null;
  }, []);

  const startInteraction = useCallback(
    (mode: InteractionMode, event: ReactPointerEvent<HTMLElement>) => {
      event.preventDefault();
      event.stopPropagation();

        onSelect?.();
      pause();
      clearInteraction();

      interactionRef.current = {
        mode,
        pointerId: event.pointerId,
        startX: event.clientX,
        origin: getClipBounds(clip),
        assetDurationFrames,
      };

      clipRef.current?.classList.add('clip-block--interacting');

      const onPointerMove = (moveEvent: PointerEvent) => {
        const interaction = interactionRef.current;
        const element = clipRef.current;

        if (
          !interaction ||
          !element ||
          moveEvent.pointerId !== interaction.pointerId
        ) {
          return;
        }

        const deltaFrames = pixelsToFrames(
          moveEvent.clientX - interaction.startX,
          fpsRef.current,
          pixelsPerSecondRef.current,
        );

        if (interaction.mode === 'move') {
          applyClipVisual(
            element,
            computeMoveStartFrame(interaction.origin.startFrame, deltaFrames),
            interaction.origin.durationInFrames,
            fpsRef.current,
            pixelsPerSecondRef.current,
          );
          return;
        }

        const bounds =
          interaction.mode === 'resize-right'
            ? computeResizeRight(
                interaction.origin,
                deltaFrames,
                interaction.assetDurationFrames,
              )
            : computeResizeLeft(
                interaction.origin,
                deltaFrames,
                interaction.assetDurationFrames,
              );

        applyClipVisual(
          element,
          bounds.startFrame,
          bounds.durationInFrames,
          fpsRef.current,
          pixelsPerSecondRef.current,
        );
      };

      const onPointerUp = (upEvent: PointerEvent) => {
        const interaction = interactionRef.current;

        if (!interaction || upEvent.pointerId !== interaction.pointerId) {
          return;
        }

        const deltaFrames = pixelsToFrames(
          upEvent.clientX - interaction.startX,
          fpsRef.current,
          pixelsPerSecondRef.current,
        );

        if (interaction.mode === 'move') {
          dispatch({
            type: 'MOVE_CLIP',
            clipId: clipIdRef.current,
            startFrame: computeMoveStartFrame(
              interaction.origin.startFrame,
              deltaFrames,
            ),
          });
        } else {
          const bounds =
            interaction.mode === 'resize-right'
              ? computeResizeRight(
                  interaction.origin,
                  deltaFrames,
                  interaction.assetDurationFrames,
                )
              : computeResizeLeft(
                  interaction.origin,
                  deltaFrames,
                  interaction.assetDurationFrames,
                );

          dispatch({
            type: 'UPDATE_CLIP',
            clipId: clipIdRef.current,
            ...bounds,
          });
        }

        clearInteraction();
      };

      listenersRef.current = { move: onPointerMove, up: onPointerUp };
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    },
    [assetDurationFrames, clip, clearInteraction, dispatch, onSelect, pause],
  );

  return {
    clipRef,
    onMovePointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      startInteraction('move', event);
    },
    onResizeLeftPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      startInteraction('resize-left', event);
    },
    onResizeRightPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      startInteraction('resize-right', event);
    },
  };
}
