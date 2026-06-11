import { useEditor } from '../../../store';
import type { Track } from '../../../types/timeline';
import { TrashIcon, VolumeIcon, VolumeMutedIcon } from './icons/TimelineIcons';
import './Timeline.css';

type TrackHeaderProps = {
  track: Track;
  selectedClipId?: string | null;
};

export function TrackHeader({ track, selectedClipId }: TrackHeaderProps) {
  const { dispatch } = useEditor();
  const selectedClip = track.clips.find((clip) => clip.id === selectedClipId);
  const isClipSelectedOnTrack = Boolean(selectedClip);
  const isMuted = selectedClip?.muted ?? false;

  return (
    <div className="track-header">
      <span className="track-header-label">{track.label}</span>
      <div className="track-header-actions">
        <button
          type="button"
          className={`track-header-btn${isMuted ? ' track-header-btn--active' : ''}`}
          aria-label={
            isMuted ? 'Unmute selected clip' : 'Mute selected clip'
          }
          disabled={!isClipSelectedOnTrack}
          onClick={() => {
            if (selectedClipId) {
              dispatch({ type: 'TOGGLE_CLIP_MUTE', clipId: selectedClipId });
            }
          }}
        >
          {isMuted ? <VolumeMutedIcon /> : <VolumeIcon />}
        </button>
        <button
          type="button"
          className="track-header-btn"
          aria-label="Delete selected clip"
          disabled={!isClipSelectedOnTrack}
          onClick={() => {
            if (selectedClipId) {
              dispatch({ type: 'REMOVE_CLIP', clipId: selectedClipId });
            }
          }}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}
