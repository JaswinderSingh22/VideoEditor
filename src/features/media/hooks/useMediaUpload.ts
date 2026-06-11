import { useCallback, useRef, type ChangeEvent } from 'react';
import { useEditor } from '../../../store';
import { extractMediaMetadata } from '../utils/extractMediaMetadata';

export function useMediaUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { dispatch } = useEditor();

  const uploadFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileList = Array.from(files);

      for (const file of fileList) {
        try {
          const metadata = await extractMediaMetadata(file);

          dispatch({
            type: 'UPLOAD_MEDIA',
            asset: {
              id: crypto.randomUUID(),
              ...metadata,
            },
          });
        } catch (error) {
          console.error(`Failed to upload ${file.name}:`, error);
        }
      }
    },
    [dispatch],
  );

  const openFilePicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files?.length) {
        void uploadFiles(event.target.files);
        event.target.value = '';
      }
    },
    [uploadFiles],
  );

  return {
    inputRef,
    uploadFiles,
    openFilePicker,
    handleFileChange,
  };
}
