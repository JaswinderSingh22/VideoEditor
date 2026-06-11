import { Sequence, Audio } from 'remotion';
import type { MediaAsset } from '../../types/media';
import type { TimelineClip } from '../../types/timeline';

type AudioClipSequenceProps = {
  clip: TimelineClip;
  asset: MediaAsset;
  muted?: boolean;
};

export function AudioClipSequence({
  clip,
  asset,
  muted = false,
}: AudioClipSequenceProps) {
  const sourceEndFrame = clip.trimStartFrame + clip.durationInFrames;

  return (
    <Sequence
      from={clip.startFrame}
      durationInFrames={clip.durationInFrames}
      name={asset.name}
    >
      <Audio
        src={asset.src}
        startFrom={clip.trimStartFrame}
        endAt={sourceEndFrame}
        volume={muted ? 0 : 1}
      />
    </Sequence>
  );
}
