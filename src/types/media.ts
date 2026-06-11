export type MediaKind = 'video' | 'audio';

export type MediaAsset = {
  id: string;
  name: string;
  kind: MediaKind;
  src: string;
  thumbnailSrc: string;
  durationInSeconds: number;
  width?: number;
  height?: number;
};
