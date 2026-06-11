import type { PlayerRef } from '@remotion/player';
import { createContext, type RefObject } from 'react';

export type PlaybackContextValue = {
  playerRef: RefObject<PlayerRef | null>;
  play: () => void;
  pause: () => void;
  seek: (frame: number) => void;
  togglePlayback: () => void;
  handleFrameUpdate: (frame: number) => void;
  handlePlayerEnded: () => void;
};

export const PlaybackContext = createContext<PlaybackContextValue | null>(null);
