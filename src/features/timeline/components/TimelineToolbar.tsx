import { useMediaUpload } from '../../media/hooks/useMediaUpload';
import { usePlayback } from '../../playback';
import { useEditor } from '../../../store';
import { formatDurationClock, framesToSeconds } from '../utils/timelineMath';
import { PauseIcon, PlayIcon, PlusIcon, TrashIcon } from './icons/TimelineIcons';
import './Timeline.css';

export function TimelineToolbar() {
  const { state, dispatch } = useEditor();
  const { togglePlayback } = usePlayback();
  const { inputRef, openFilePicker, handleFileChange } = useMediaUpload();

  const { currentFrame, isPlaying, project, selectedClipId } = state;
  const currentSeconds = framesToSeconds(currentFrame, project.fps);
  const durationSeconds = framesToSeconds(
    project.durationInFrames,
    project.fps,
  );

  const handleDelete = () => {
    if (!selectedClipId) {
      return;
    }

    dispatch({ type: 'REMOVE_CLIP', clipId: selectedClipId });
  };

  return (
    <div className="timeline-toolbar">
      <input
        ref={inputRef}
        type="file"
        accept="video/*,audio/*"
        multiple
        hidden
        onChange={handleFileChange}
      />

      <div className="timeline-toolbar-left">
        <button
          type="button"
          className="timeline-btn timeline-btn--primary"
          aria-label="Upload media"
          onClick={openFilePicker}
        >
          <PlusIcon />
        </button>
        <div className="timeline-toolbar-divider" />
        <button
          type="button"
          className="timeline-btn timeline-btn--ghost"
          aria-label="Delete selected clip"
          disabled={!selectedClipId}
          onClick={handleDelete}
        >
          <TrashIcon />
        </button>
      </div>

      <div className="timeline-toolbar-right">
        <button
          type="button"
          className="timeline-preview-btn"
          onClick={() =>
            dispatch({ type: 'SET_COMPOSITION_PREVIEW_OPEN', open: true })
          }
        >
          Preview
        </button>
        <button
          type="button"
          className="timeline-btn timeline-btn--ghost"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          onClick={togglePlayback}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
        <span className="timeline-time">
          {formatDurationClock(currentSeconds)} |{' '}
          {formatDurationClock(durationSeconds)}
        </span>
      </div>
    </div>
  );
}
