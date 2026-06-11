import { Player } from '@remotion/player';
import { useMemo } from 'react';
import { EditorComposition } from '../../../remotion/Composition';
import { mapTimelineToInputProps } from '../../../remotion/mapTimelineToInputProps';
import { useEditor } from '../../../store';
import './CompositionPreviewModal.css';

export function CompositionPreviewModal() {
  const { state, dispatch } = useEditor();
  const { project, assets, compositionPreviewOpen } = state;
  const hasClips = project.tracks.some((track) => track.clips.length > 0);

  const inputProps = useMemo(
    () => mapTimelineToInputProps(project, assets),
    [project, assets],
  );

  if (!compositionPreviewOpen) {
    return null;
  }

  const close = () => {
    dispatch({ type: 'SET_COMPOSITION_PREVIEW_OPEN', open: false });
  };

  return (
    <div className="composition-preview-overlay" onClick={close}>
      <div
        className="composition-preview-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="composition-preview-header">
          <h2>Composition preview</h2>
          <button type="button" className="composition-preview-close" onClick={close}>
            Close
          </button>
        </div>

        <div className="composition-preview-body">
          {hasClips ? (
            <Player
              component={EditorComposition}
              inputProps={inputProps}
              durationInFrames={project.durationInFrames}
              compositionWidth={project.width}
              compositionHeight={project.height}
              fps={project.fps}
              style={{ width: '100%' }}
              controls
              autoPlay={false}
              clickToPlay
              numberOfSharedAudioTags={5}
            />
          ) : (
            <p className="composition-preview-empty">
              Add clips to the timeline to preview the composition.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
