export function orbitStep(width: number, cardWidth: number, count = 5) {
  return Math.min(cardWidth * 0.66, (width - cardWidth) / Math.max(1, count - 1));
}

export function orbitPose(index: number, position: number, count: number, step: number) {
  // Wrap only at the two furthest positions, where the departing card has faded out.
  const half = count / 2;
  const offset = (index - position + count + half) % count - half;
  const distance = Math.abs(offset);
  return {
    x: offset * step,
    y: distance * (23 + distance * 13),
    rotation: offset * 5,
    scale: 1 - distance * 0.105,
    opacity: Math.min(1, (half - distance) * 3),
    layer: 100 - Math.round(distance * 30),
    side: offset > 0 ? "right" : "left",
  };
}
