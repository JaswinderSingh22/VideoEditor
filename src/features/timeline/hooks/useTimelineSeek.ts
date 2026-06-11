import { useCallback, type MouseEvent } from 'react';
import { usePlayback } from '../../playback';
import { TRACK_HEADER_WIDTH } from '../constants';

type UseTimelineSeekOptions = {
  fps: number;
  pixelsPerSecond: number;
};

export function useTimelineSeek({
  fps,
  pixelsPerSecond,
}: UseTimelineSeekOptions) {
  const { seek } = usePlayback();

  const seekFromPointer = useCallback(
    (clientX: number, container: HTMLElement) => {
      const rect = container.getBoundingClientRect();
      const scrollLeft = container.scrollLeft;
      const x = clientX - rect.left + scrollLeft - TRACK_HEADER_WIDTH;
      const seconds = x / pixelsPerSecond;
      const frame = Math.round(seconds * fps);

      seek(frame);
    },
    [fps, pixelsPerSecond, seek],
  );

  const handleSeekClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const scrollContainer = event.currentTarget.closest('.timeline-scroll');

      if (!scrollContainer) {
        return;
      }

      seekFromPointer(event.clientX, scrollContainer as HTMLElement);
    },
    [seekFromPointer],
  );

  return { handleSeekClick, seekFromPointer };
}
