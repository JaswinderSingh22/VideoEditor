import type { MediaAsset } from '../../../types/media';
import type { TrackKind, TimelineClip } from '../../../types/timeline';
import { useClipInteraction } from '../hooks/useClipInteraction';
import { framesToPixels } from '../utils/timelineMath';
import { AudioWaveform } from './AudioWaveform';
import './Timeline.css';

type ClipBlockProps = {
  clip: TimelineClip;
  asset: MediaAsset;
  trackKind: TrackKind;
  fps: number;
  pixelsPerSecond: number;
  isSelected?: boolean;
  onSelect?: () => void;
};

export function ClipBlock({
  clip,
  asset,
  trackKind,
  fps,
  pixelsPerSecond,
  isSelected = false,
  onSelect,
}: ClipBlockProps) {
  const {
    clipRef,
    onMovePointerDown,
    onResizeLeftPointerDown,
    onResizeRightPointerDown,
  } = useClipInteraction({
    clip,
    asset,
    fps,
    pixelsPerSecond,
    onSelect,
  });

  const left = framesToPixels(clip.startFrame, fps, pixelsPerSecond);
  const width = framesToPixels(clip.durationInFrames, fps, pixelsPerSecond);

  return (
    <div
      ref={clipRef}
      className={[
        'clip-block',
        `clip-block--${trackKind}`,
        isSelected ? 'clip-block--selected' : '',
        clip.muted ? 'clip-block--muted' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ left, width }}
    >
      <div
        className="clip-resize-handle clip-resize-handle--left"
        onPointerDown={onResizeLeftPointerDown}
      />
      <div className="clip-body" onPointerDown={onMovePointerDown}>
        {trackKind === 'video' && !isSelected ? (
          <div className="clip-filmstrip" aria-hidden>
            {Array.from({ length: Math.max(2, Math.floor(width / 28)) }).map(
              (_, index) => (
                <div key={index} className="clip-filmstrip-frame" />
              ),
            )}
          </div>
        ) : null}
        {trackKind === 'audio' && !isSelected ? (
          <AudioWaveform seed={clip.id.charCodeAt(0)} />
        ) : null}
      </div>
      <div
        className="clip-resize-handle clip-resize-handle--right"
        onPointerDown={onResizeRightPointerDown}
      />
    </div>
  );
}
