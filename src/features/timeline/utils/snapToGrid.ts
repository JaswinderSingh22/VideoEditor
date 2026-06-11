export function snapToGrid(frame: number, gridSize: number): number {
  if (gridSize <= 0) {
    return frame;
  }

  return Math.round(frame / gridSize) * gridSize;
}
