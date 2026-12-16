const spread = 165 * Math.PI / 180;
const sideInset = 20;
const verticalInset = 11;
const gap = 12;
const deckWidth = 310;
// Match the reference fan: successive edges step down/right and turn clockwise.
const stack = [
  { rotation: -8, tilt: 21 },
  { rotation: -4, tilt: 18 },
  { rotation: 0, tilt: 15 },
  { rotation: 4, tilt: 12 },
  { rotation: 7, tilt: 10 },
];

const orbitAngle = (index: number) => (-90 + index * 72) * Math.PI / 180;

export function fitOrbit(width: number, height: number, cardWidth: number, cardHeight: number) {
  const x = (width - cardWidth) / 2 - sideInset;
  const y = (height - cardHeight) / 2 - verticalInset;
  if (x <= 0 || y <= 0) return null;

  // Give the lower pair a full row, then lift the two side cards to clear it.
  const sideY = Math.min(-y * 0.31, y - cardHeight - gap);
  const lowerX = Math.max(x * 0.58, (cardWidth + gap) / 2);
  if (sideY < -y + cardHeight * 0.22 || lowerX > x) return null;
  const centers = [
    { x: 0, y: -y },
    { x, y: sideY },
    { x: lowerX, y },
    { x: -lowerX, y },
    { x: -x, y: sideY },
  ];
  const fits = centers.every((a, index) => centers.slice(index + 1).every((b) =>
    Math.abs(a.x - b.x) >= cardWidth + gap || Math.abs(a.y - b.y) >= cardHeight + gap,
  ));
  return fits ? { x, y, width, height, cardWidth, cardHeight, centers } : null;
}

type Orbit = NonNullable<ReturnType<typeof fitOrbit>>;

export function orbitPose(orbit: Orbit, index: number, progress: number) {
  const start = stack[index];
  // Begin opening as soon as the gallery pins, then ease to rest.
  const eased = progress * (0.5 + progress * (2 - 1.5 * progress));
  const u = eased * (1 - index * 0.055 * (1 - eased));
  const compact = 1 - eased;
  const scale = 1 - (1 - Math.min(1, deckWidth / orbit.cardWidth)) * compact;
  // Rotate fastest near the stack; the last third emphasizes outward motion.
  const restingAngle = orbitAngle(index);
  const angle = restingAngle - spread * Math.pow(1 - u, 1.45);
  const radius = u * (0.26 + u * (1.48 - 0.74 * u));
  const rotation = start.rotation * (1 - u) - start.tilt * Math.sin(Math.PI * u);
  const rad = rotation * Math.PI / 180;
  const halfX = scale * (orbit.cardWidth * Math.cos(rad) + orbit.cardHeight * Math.abs(Math.sin(rad))) / 2;
  const halfY = scale * (orbit.cardHeight * Math.cos(rad) + orbit.cardWidth * Math.abs(Math.sin(rad))) / 2;
  const depth = (index - 2) * (1 - u);
  const center = orbit.centers[index];
  const settleX = (center.x - orbit.x * Math.cos(restingAngle)) * u * u;
  const settleY = (center.y - orbit.y * Math.sin(restingAngle)) * u * u;
  const x = orbit.x * radius * Math.cos(angle) + settleX + depth * orbit.cardWidth * scale * 0.019;
  const y = orbit.y * radius * Math.sin(angle) + settleY + depth * orbit.cardHeight * scale * 0.023;
  const maxX = orbit.width / 2 - halfX - 10;
  const maxY = orbit.height / 2 - halfY - verticalInset;
  return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)), rotation, scale, compact };
}
