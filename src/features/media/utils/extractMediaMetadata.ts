import type { MediaAsset, MediaKind } from '../../../types/media';
import { generateMediaThumbnail } from './generateThumbnail';

function getMediaKind(file: File): MediaKind | null {
  if (file.type.startsWith('video/')) {
    return 'video';
  }

  if (file.type.startsWith('audio/')) {
    return 'audio';
  }

  return null;
}

function loadMediaElement(
  src: string,
  kind: MediaKind,
): Promise<HTMLMediaElement> {
  const element =
    kind === 'video'
      ? document.createElement('video')
      : document.createElement('audio');

  element.preload = 'auto';
  element.src = src;

  if (kind === 'video') {
    (element as HTMLVideoElement).muted = true;
    (element as HTMLVideoElement).playsInline = true;
  }

  return new Promise((resolve, reject) => {
    element.addEventListener('loadeddata', () => resolve(element), {
      once: true,
    });
    element.addEventListener('error', () => reject(new Error('Failed to load media metadata')), {
      once: true,
    });
  });
}

export async function extractMediaMetadata(
  file: File,
): Promise<Omit<MediaAsset, 'id'>> {
  const kind = getMediaKind(file);

  if (!kind) {
    throw new Error('Only video and audio files are supported');
  }

  const src = URL.createObjectURL(file);
  const element = await loadMediaElement(src, kind);

  if (!Number.isFinite(element.duration) || element.duration <= 0) {
    URL.revokeObjectURL(src);
    throw new Error('Could not read media duration');
  }

  const thumbnailSrc = await generateMediaThumbnail(element, kind);

  return {
    name: file.name,
    kind,
    src,
    thumbnailSrc,
    durationInSeconds: element.duration,
    width: kind === 'video' ? (element as HTMLVideoElement).videoWidth : undefined,
    height: kind === 'video' ? (element as HTMLVideoElement).videoHeight : undefined,
  };
}
