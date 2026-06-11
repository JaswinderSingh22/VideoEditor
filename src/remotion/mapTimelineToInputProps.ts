import type { MediaAsset } from '../types/media';
import type { TimelineProject } from '../types/timeline';

export type CompositionInputProps = {
  project: TimelineProject;
  assets: Record<string, MediaAsset>;
};

export function mapTimelineToInputProps(
  project: TimelineProject,
  assets: Record<string, MediaAsset>,
): CompositionInputProps {
  return { project, assets };
}
