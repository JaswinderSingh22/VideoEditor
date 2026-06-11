import type { ReactNode } from 'react';
import { PlaybackProvider } from '../features/playback';
import { EditorProvider } from '../store';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <EditorProvider>
      <PlaybackProvider>{children}</PlaybackProvider>
    </EditorProvider>
  );
}
