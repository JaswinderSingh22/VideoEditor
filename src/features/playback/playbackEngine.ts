export type PlaybackEngineConfig = {
  getFps: () => number;
  getDurationInFrames: () => number;
  getCurrentFrame: () => number;
  onFrame: (frame: number) => void;
  onPlayingChange: (playing: boolean) => void;
  onEnded: () => void;
};

export type PlaybackEngine = {
  play: () => void;
  pause: () => void;
  seek: (frame: number) => void;
  isPlaying: () => boolean;
  destroy: () => void;
};

function clampFrame(frame: number, durationInFrames: number): number {
  const maxFrame = Math.max(durationInFrames - 1, 0);

  return Math.min(Math.max(Math.floor(frame), 0), maxFrame);
}

export function createPlaybackEngine(
  config: PlaybackEngineConfig,
): PlaybackEngine {
  let rafId: number | null = null;
  let playing = false;
  let anchorFrame = 0;
  let anchorTime = 0;

  function cancelLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick() {
    if (!playing) {
      return;
    }

    const fps = config.getFps();
    const durationInFrames = config.getDurationInFrames();
    const maxFrame = Math.max(durationInFrames - 1, 0);
    const elapsedSeconds = (performance.now() - anchorTime) / 1000;
    const frame = Math.floor(anchorFrame + elapsedSeconds * fps);

    if (frame >= maxFrame) {
      config.onFrame(maxFrame);
      pause();
      config.onEnded();
      return;
    }

    if (frame !== config.getCurrentFrame()) {
      config.onFrame(frame);
    }

    rafId = requestAnimationFrame(tick);
  }

  function play() {
    if (playing) {
      return;
    }

    if (config.getDurationInFrames() <= 1) {
      return;
    }

    playing = true;
    anchorFrame = config.getCurrentFrame();
    anchorTime = performance.now();
    config.onPlayingChange(true);
    rafId = requestAnimationFrame(tick);
  }

  function pause() {
    if (!playing) {
      return;
    }

    playing = false;
    cancelLoop();
    config.onPlayingChange(false);
  }

  function seek(frame: number) {
    const clamped = clampFrame(frame, config.getDurationInFrames());
    config.onFrame(clamped);

    if (playing) {
      anchorFrame = clamped;
      anchorTime = performance.now();
    }
  }

  function destroy() {
    pause();
  }

  return {
    play,
    pause,
    seek,
    isPlaying: () => playing,
    destroy,
  };
}
