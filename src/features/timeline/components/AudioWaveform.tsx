type AudioWaveformProps = {
  seed?: number;
};

function buildWaveformPoints(seed: number, count: number): string {
  const points: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const x = (index / (count - 1)) * 100;
    const wave =
      Math.sin(index * 0.35 + seed) * 0.35 +
      Math.sin(index * 0.12 + seed * 2) * 0.25 +
      Math.cos(index * 0.08) * 0.15;
    const amplitude = 12 + Math.abs(wave) * 28;
    const y = 24 - amplitude;
    points.push(`${x},${y}`);
  }

  return points.join(' ');
}

export function AudioWaveform({ seed = 1 }: AudioWaveformProps) {
  const topPoints = buildWaveformPoints(seed, 80);
  const bottomPoints = buildWaveformPoints(seed + 3, 80)
    .split(' ')
    .map((point) => {
      const [x, y] = point.split(',');
      return `${x},${48 - Number(y)}`;
    })
    .join(' ');

  return (
    <svg
      className="audio-waveform"
      viewBox="0 0 100 48"
      preserveAspectRatio="none"
      aria-hidden
    >
      <polygon
        className="audio-waveform-fill"
        points={`0,24 ${topPoints} 100,24 ${bottomPoints.split(' ').reverse().join(' ')}`}
      />
      <polyline className="audio-waveform-line" points={topPoints} />
      <polyline
        className="audio-waveform-line"
        points={bottomPoints}
      />
    </svg>
  );
}
