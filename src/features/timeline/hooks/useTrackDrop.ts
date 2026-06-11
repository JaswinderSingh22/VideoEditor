import { useCallback, type DragEvent } from 'react';
import { ASSET_DRAG_MIME } from '../../media/constants';
import { useAddAssetToTimeline } from '../../media/hooks/useAddAssetToTimeline';
import type { MediaAsset } from '../../../types/media';
import type { TrackKind } from '../../../types/timeline';
import { pixelsToFrames } from '../utils/timelineMath';

type UseTrackDropOptions = {
  trackKind: TrackKind;
  assets: Record<string, MediaAsset>;
  fps: number;
  pixelsPerSecond: number;
};

export function useTrackDrop({
  trackKind,
  assets,
  fps,
  pixelsPerSecond,
}: UseTrackDropOptions) {
  const { addAssetToTimeline } = useAddAssetToTimeline();

  const handleDragOver = useCallback((event: DragEvent<HTMLElement>) => {
    if (event.dataTransfer.types.includes(ASSET_DRAG_MIME)) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
    }
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      event.stopPropagation();

      const assetId = event.dataTransfer.getData(ASSET_DRAG_MIME);
      const asset = assets[assetId];

      if (!asset) {
        return;
      }

      const expectedKind = trackKind === 'video' ? 'video' : 'audio';

      if (asset.kind !== expectedKind) {
        return;
      }

      const lane = event.currentTarget;
      const rect = lane.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const startFrame = pixelsToFrames(x, fps, pixelsPerSecond);

      addAssetToTimeline(assetId, startFrame);
    },
    [addAssetToTimeline, assets, fps, pixelsPerSecond, trackKind],
  );

  return {
    handleDragOver,
    handleDrop,
  };
}
