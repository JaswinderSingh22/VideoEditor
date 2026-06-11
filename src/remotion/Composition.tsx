import { AbsoluteFill } from 'remotion';
import { AudioClipSequence } from './sequences/AudioClipSequence';
import { VideoClipSequence } from './sequences/VideoClipSequence';
import type { CompositionInputProps } from './mapTimelineToInputProps';

export function EditorComposition({ project, assets }: CompositionInputProps) {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {project.tracks
        .filter((track) => track.kind === 'video')
        .flatMap((track) =>
          track.clips.map((clip) => {
            const asset = assets[clip.assetId];
            if (!asset) {
              return null;
            }

            return (
              <VideoClipSequence
                key={clip.id}
                clip={clip}
                asset={asset}
                muted={clip.muted}
              />
            );
          }),
        )}
      {project.tracks
        .filter((track) => track.kind === 'audio')
        .flatMap((track) =>
          track.clips.map((clip) => {
            const asset = assets[clip.assetId];
            if (!asset) {
              return null;
            }

            return (
              <AudioClipSequence
                key={clip.id}
                clip={clip}
                asset={asset}
                muted={clip.muted}
              />
            );
          }),
        )}
    </AbsoluteFill>
  );
}
