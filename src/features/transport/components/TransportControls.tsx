import { formatTimecode } from '../../timeline/utils/timelineMath';
import { useEditor } from '../../../store';

export function TransportControls() {
  const { state, dispatch } = useEditor();
  const { project, currentFrame, isPlaying } = state;

  return (
    <div className="transport-controls">
      <button
        type="button"
        onClick={() =>
          dispatch({ type: 'SET_IS_PLAYING', isPlaying: !isPlaying })
        }
      >
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <span>
        {formatTimecode(currentFrame, project.fps)} /{' '}
        {formatTimecode(project.durationInFrames, project.fps)}
      </span>
    </div>
  );
}
