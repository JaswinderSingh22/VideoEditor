import type { MouseEvent } from 'react';
import { RULER_LABEL_INTERVAL_SECONDS } from '../constants';
import { framesToSeconds } from '../utils/timelineMath';
import './Timeline.css';

type TimeRulerProps = {
  durationInFrames: number;
  fps: number;
  pixelsPerSecond: number;
  onSeek?: (event: MouseEvent<HTMLElement>) => void;
};

export function TimeRuler({
  durationInFrames,
  fps,
  pixelsPerSecond,
  onSeek,
}: TimeRulerProps) {
  const durationSeconds = framesToSeconds(durationInFrames, fps);
  const width = durationSeconds * pixelsPerSecond;
  const tickCount = Math.ceil(durationSeconds);

  return (
    <div
      className="time-ruler time-ruler--seekable"
      style={{ width }}
      onClick={onSeek}
    >
      {Array.from({ length: tickCount + 1 }, (_, second) => {
        const isLabelTick = second % RULER_LABEL_INTERVAL_SECONDS === 0 && second > 0;

        return (
          <div
            key={second}
            className="time-ruler-tick"
            style={{ left: second * pixelsPerSecond }}
          >
            {isLabelTick ? (
              <span className="time-ruler-label">{second}s</span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
