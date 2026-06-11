import { createContext, type Dispatch } from 'react';
import type { EditorAction, EditorState } from './types';

export type EditorContextValue = {
  state: EditorState;
  dispatch: Dispatch<EditorAction>;
};

export const EditorContext = createContext<EditorContextValue | null>(null);
