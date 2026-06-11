import { ASSET_DRAG_MIME } from '../constants';
import { useAddAssetToTimeline } from '../hooks/useAddAssetToTimeline';
import { useEditor } from '../../../store';

export function MediaLibrary() {
  const { state, dispatch } = useEditor();
  const { addAssetToTimeline } = useAddAssetToTimeline();
  const assets = Object.values(state.assets);

  if (assets.length === 0) {
    return <p className="editor-sidebar-empty">No media uploaded yet.</p>;
  }

  return (
    <div className="editor-asset-list">
      {assets.map((asset) => (
        <div
          key={asset.id}
          className="editor-asset-card"
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData(ASSET_DRAG_MIME, asset.id);
            event.dataTransfer.effectAllowed = 'copy';
          }}
        >
          <div className="editor-asset-thumb-wrap">
            <img
              className="editor-asset-thumb"
              src={asset.thumbnailSrc}
              alt={asset.name}
            />
          </div>
          <div className="editor-asset-footer">
            <span className="editor-asset-name">{asset.name}</span>
            <button
              type="button"
              className="editor-asset-add"
              aria-label={`Add ${asset.name} to timeline`}
              onClick={() => addAssetToTimeline(asset.id)}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="editor-asset-remove"
            aria-label={`Remove ${asset.name} from history`}
            onClick={() =>
              dispatch({ type: 'REMOVE_ASSET', assetId: asset.id })
            }
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
