import { Player } from '@remotion/player';
import { useEffect, useMemo } from 'react';
import { usePlayback } from '../../playback';
import { EditorComposition } from '../../../remotion/Composition';
import { mapTimelineToInputProps } from '../../../remotion/mapTimelineToInputProps';
import { useEditor } from '../../../store';

export function PreviewPanel() {
  const { state } = useEditor();
  const { playerRef, handleFrameUpdate, handlePlayerEnded } = usePlayback();
  const { project, assets, currentFrame, isPlaying } = state;
  const hasClips = project.tracks.some((track) => track.clips.length > 0);
  const inputProps = useMemo(
    () => mapTimelineToInputProps(project, assets),
    [project, assets],
  );

  useEffect(() => {
    const player = playerRef.current;

    if (!player) {
      return;
    }

    const onFrameUpdate = (event: { detail: { frame: number } }) => {
      handleFrameUpdate(event.detail.frame);
    };

    const onEnded = () => {
      handlePlayerEnded();
    };

    player.addEventListener('frameupdate', onFrameUpdate);
    player.addEventListener('ended', onEnded);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
      player.removeEventListener('ended', onEnded);
    };
  }, [handleFrameUpdate, handlePlayerEnded, playerRef, hasClips]);

  useEffect(() => {
    if (!isPlaying) {
      playerRef.current?.seekTo(currentFrame);
    }
  }, [playerRef, currentFrame, isPlaying, inputProps, project.durationInFrames]);

  if (!hasClips) {
    return (
      <div className="preview-panel">
        <div className="preview-placeholder">
          <span className="preview-placeholder-text">
            Upload video or audio to preview
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-panel">
      <Player
        ref={playerRef}
        component={EditorComposition}
        inputProps={inputProps}
        durationInFrames={project.durationInFrames}
        compositionWidth={project.width}
        compositionHeight={project.height}
        fps={project.fps}
        style={{ width: '100%', height: '100%' }}
        controls={false}
        clickToPlay={false}
        spaceKeyToPlayOrPause={false}
        initiallyShowControls={false}
        numberOfSharedAudioTags={5}
      />
    </div>
  );
}
