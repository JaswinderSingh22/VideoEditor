import { useCallback } from 'react';
import { useEditor } from '../../../store';

export function useAddAssetToTimeline() {
  const { dispatch } = useEditor();

  const addAssetToTimeline = useCallback(
    (assetId: string, startFrame?: number) => {
      dispatch({
        type: 'ADD_ASSET_TO_TIMELINE',
        assetId,
        startFrame,
      });
    },
    [dispatch],
  );

  return { addAssetToTimeline };
}
