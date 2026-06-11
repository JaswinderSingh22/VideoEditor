import { useMediaUpload } from '../hooks/useMediaUpload';

type MediaUploadProps = {
  className?: string;
  variant?: 'button' | 'unstyled';
  children?: React.ReactNode;
};

export function MediaUpload({
  className,
  variant = 'button',
  children,
}: MediaUploadProps) {
  const { inputRef, openFilePicker, handleFileChange } = useMediaUpload();

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="video/*,audio/*"
        multiple
        hidden
        onChange={handleFileChange}
      />
      {variant === 'unstyled' ? (
        <div className={className}>{children}</div>
      ) : (
        <button type="button" className={className} onClick={openFilePicker}>
          {children ?? 'Upload media'}
        </button>
      )}
    </>
  );
}
