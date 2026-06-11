import { useEditor } from '../../../store';
import { TRACK_HEADER_WIDTH } from '../constants';
import { useTimelineSeek } from '../hooks/useTimelineSeek';
import { useTimelineZoom } from '../hooks/useTimelineZoom';
import { framesToPixels, framesToSeconds } from '../utils/timelineMath';
import { Playhead } from './Playhead';
import { TimeRuler } from './TimeRuler';
import { TimelineToolbar } from './TimelineToolbar';
import { TrackRow } from './TrackRow';
import './Timeline.css';

export function Timeline() {
  const { state, dispatch } = useEditor();
  const { pixelsPerSecond } = useTimelineZoom();

  const { project, assets, currentFrame, selectedClipId } = state;
  const { handleSeekClick } = useTimelineSeek({
    fps: project.fps,
    pixelsPerSecond,
  });

  const contentWidth =
    framesToSeconds(project.durationInFrames, project.fps) * pixelsPerSecond;
  const playheadLeft =
    TRACK_HEADER_WIDTH +
    framesToPixels(currentFrame, project.fps, pixelsPerSecond);

  return (
    <section className="timeline-panel">
      <TimelineToolbar />

      <div className="timeline-scroll">
        <div
          className="timeline-canvas"
          style={{
            width: TRACK_HEADER_WIDTH + contentWidth,
            minWidth: '100%',
          }}
        >
          <div className="timeline-ruler-row">
            <div className="timeline-corner" />
            <TimeRuler
              durationInFrames={project.durationInFrames}
              fps={project.fps}
              pixelsPerSecond={pixelsPerSecond}
              onSeek={handleSeekClick}
            />
          </div>

          <div className="timeline-tracks">
            {project.tracks.map((track) => (
              <TrackRow
                key={track.id}
                track={track}
                assets={assets}
                fps={project.fps}
                pixelsPerSecond={pixelsPerSecond}
                durationInFrames={project.durationInFrames}
                selectedClipId={selectedClipId}
                onSelectClip={(clipId) =>
                  dispatch({ type: 'SELECT_CLIP', clipId })
                }
                onSeek={handleSeekClick}
              />
            ))}
          </div>

          <Playhead left={playheadLeft} />
        </div>
      </div>
    </section>
  );
}
