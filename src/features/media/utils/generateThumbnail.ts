function captureVideoThumbnail(video: HTMLVideoElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
    };

    const onSeeked = () => {
      try {
        const canvas = document.createElement('canvas');
        const width = video.videoWidth || 320;
        const height = video.videoHeight || 180;
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext('2d');

        if (!context) {
          reject(new Error('Could not create canvas context'));
          return;
        }

        context.drawImage(video, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      } catch (error) {
        reject(error);
      } finally {
        cleanup();
      }
    };

    const onError = () => {
      cleanup();
      reject(new Error('Failed to seek video for thumbnail'));
    };

    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.currentTime = Math.min(0.25, Math.max(video.duration - 0.01, 0));
  });
}

function generateAudioThumbnail(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 90;

  const context = canvas.getContext('2d');

  if (!context) {
    return '';
  }

  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#2a3340');
  gradient.addColorStop(1, '#1a1f28');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const barCount = 28;
  const barWidth = canvas.width / barCount;

  for (let index = 0; index < barCount; index += 1) {
    const amplitude =
      0.25 +
      Math.abs(Math.sin(index * 0.55)) * 0.35 +
      Math.abs(Math.cos(index * 0.31)) * 0.2;
    const barHeight = amplitude * canvas.height * 0.7;
    const x = index * barWidth + barWidth * 0.2;
    const y = (canvas.height - barHeight) / 2;

    context.fillStyle = 'rgba(96, 165, 250, 0.85)';
    context.fillRect(x, y, barWidth * 0.6, barHeight);
  }

  return canvas.toDataURL('image/jpeg', 0.9);
}

export async function generateMediaThumbnail(
  element: HTMLMediaElement,
  kind: 'video' | 'audio',
): Promise<string> {
  if (kind === 'video') {
    return captureVideoThumbnail(element as HTMLVideoElement);
  }

  return generateAudioThumbnail();
}
