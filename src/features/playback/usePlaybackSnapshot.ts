import { useMemo } from 'react';
import { useEditor } from '../../store';
import { resolvePlaybackAtFrame } from './resolvePlaybackAtFrame';

export function usePlaybackSnapshot() {
  const { state } = useEditor();
  const { project, assets, currentFrame } = state;

  return useMemo(
    () => resolvePlaybackAtFrame(project, assets, currentFrame),
    [project, assets, currentFrame],
  );
}
