import { useState } from 'react';
import { PIXELS_PER_SECOND } from '../constants';

export function useTimelineZoom(
  initialPixelsPerSecond = PIXELS_PER_SECOND,
) {
  const [pixelsPerSecond, setPixelsPerSecond] = useState(
    initialPixelsPerSecond,
  );

  return {
    pixelsPerSecond,
    setPixelsPerSecond,
  };
}
