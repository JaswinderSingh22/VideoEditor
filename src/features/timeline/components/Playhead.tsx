import './Timeline.css';

type PlayheadProps = {
  left: number;
};

export function Playhead({ left }: PlayheadProps) {
  return (
    <div className="playhead" style={{ left }}>
      <div className="playhead-handle" />
      <div className="playhead-line" />
    </div>
  );
}
