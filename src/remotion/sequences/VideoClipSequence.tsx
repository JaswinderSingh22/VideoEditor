import { Sequence, Video } from 'remotion';
import type { MediaAsset } from '../../types/media';
import type { TimelineClip } from '../../types/timeline';

type VideoClipSequenceProps = {
  clip: TimelineClip;
  asset: MediaAsset;
  muted?: boolean;
};

export function VideoClipSequence({
  clip,
  asset,
  muted = false,
}: VideoClipSequenceProps) {
  const sourceEndFrame = clip.trimStartFrame + clip.durationInFrames;

  return (
    <Sequence
      from={clip.startFrame}
      durationInFrames={clip.durationInFrames}
      name={asset.name}
    >
      <Video
        src={asset.src}
        startFrom={clip.trimStartFrame}
        endAt={sourceEndFrame}
        volume={muted ? 0 : 1}
      />
    </Sequence>
  );
}
