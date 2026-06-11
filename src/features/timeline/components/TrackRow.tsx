import type { MouseEvent } from 'react';
import type { MediaAsset } from '../../../types/media';
import type { TimelineClip, Track } from '../../../types/timeline';
import { useTrackDrop } from '../hooks/useTrackDrop';
import { framesToSeconds } from '../utils/timelineMath';
import { ClipBlock } from './ClipBlock';
import { TrackHeader } from './TrackHeader';
import './Timeline.css';

type TrackRowProps = {
  track: Track;
  assets: Record<string, MediaAsset>;
  fps: number;
  pixelsPerSecond: number;
  durationInFrames: number;
  selectedClipId?: string | null;
  onSelectClip?: (clipId: string) => void;
  onSeek?: (event: MouseEvent<HTMLElement>) => void;
};

export function TrackRow({
  track,
  assets,
  fps,
  pixelsPerSecond,
  durationInFrames,
  selectedClipId,
  onSelectClip,
  onSeek,
}: TrackRowProps) {
  const laneWidth = framesToSeconds(durationInFrames, fps) * pixelsPerSecond;
  const { handleDragOver, handleDrop } = useTrackDrop({
    trackKind: track.kind,
    assets,
    fps,
    pixelsPerSecond,
  });

  return (
    <div className="track-row">
      <TrackHeader track={track} selectedClipId={selectedClipId} />
      <div
        className="track-lane track-lane--seekable track-lane--droppable"
        style={{ width: laneWidth }}
        onClick={onSeek}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {track.clips.map((clip: TimelineClip) => {
          const asset = assets[clip.assetId];

          if (!asset) {
            return null;
          }

          return (
            <ClipBlock
              key={clip.id}
              clip={clip}
              asset={asset}
              trackKind={track.kind}
              fps={fps}
              pixelsPerSecond={pixelsPerSecond}
              isSelected={clip.id === selectedClipId}
              onSelect={() => onSelectClip?.(clip.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
