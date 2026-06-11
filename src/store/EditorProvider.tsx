import { useMemo, useReducer, type ReactNode } from 'react';
import { EditorContext } from './editorContext';
import { editorReducer, initialEditorState } from './editorReducer';

export function EditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialEditorState);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <EditorContext.Provider value={value}>{children}</EditorContext.Provider>
  );
}
