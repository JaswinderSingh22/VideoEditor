import { MediaLibrary } from '../features/media/components/MediaLibrary';
import { MediaUpload } from '../features/media/components/MediaUpload';
import { CompositionPreviewModal } from '../features/preview/components/CompositionPreviewModal';
import { PreviewPanel } from '../features/preview/components/PreviewPanel';
import { Timeline } from '../features/timeline/components/Timeline';
import { useEditor } from '../store';
import './App.css';

export function App() {
  const { dispatch } = useEditor();

  return (
    <div className="editor">
      <div className="editor-workspace">
        <aside className="editor-sidebar">
          <div className="editor-sidebar-header">
            <p className="editor-sidebar-label">History</p>
            <p className="editor-sidebar-hint">Drag to timeline or click +</p>
          </div>

          <div className="editor-sidebar-scroll">
            <MediaLibrary />
          </div>

          <div className="editor-sidebar-footer">
            <MediaUpload className="editor-upload-btn" />
          </div>
        </aside>

        <main className="editor-main">
          <div className="editor-preview-area">
            <PreviewPanel />
          </div>

          <aside className="editor-tools">
            <div className="editor-tools-top">
              <button
                type="button"
                className="editor-chip"
                onClick={() =>
                  dispatch({ type: 'SET_COMPOSITION_PREVIEW_OPEN', open: false })
                }
              >
                Current
              </button>
              <button
                type="button"
                className="editor-chip editor-chip--active"
                onClick={() =>
                  dispatch({ type: 'SET_COMPOSITION_PREVIEW_OPEN', open: true })
                }
              >
                Preview
              </button>
            </div>
          </aside>
        </main>
      </div>

      <Timeline />
      <CompositionPreviewModal />
    </div>
  );
}
