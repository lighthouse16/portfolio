const spread = 165 * Math.PI / 180;
const sideInset = 32;
const verticalInset = 11;
const gap = 12;
// Front to back, matching the order of the project links.
const stack = [
  { x: -8, y: -10, rotation: -8, tilt: 21 },
  { x: -3, y: -5, rotation: -7, tilt: 18 },
  { x: 2, y: 0, rotation: -6, tilt: 15 },
  { x: 7, y: 5, rotation: -5, tilt: 12 },
  { x: 12, y: 10, rotation: -4, tilt: 10 },
];

export const orbitAngle = (index: number) => (-90 + index * 72) * Math.PI / 180;

export function fitOrbit(width: number, height: number, cardWidth: number, cardHeight: number) {
  const x = Math.min(width * 0.41, (width - cardWidth) / 2 - sideInset);
  const y = (height - cardHeight) / 2 - verticalInset;
  if (x <= 0 || y <= 0) return null;

  const centers = Array.from({ length: 5 }, (_, index) => ({
    x: x * Math.cos(orbitAngle(index)),
    y: y * Math.sin(orbitAngle(index)),
  }));
  const fits = centers.every((a, index) => centers.slice(index + 1).every((b) =>
    Math.abs(a.x - b.x) >= cardWidth + gap || Math.abs(a.y - b.y) >= cardHeight + gap,
  ));
  return fits ? { x, y, width, height, cardWidth, cardHeight } : null;
}

type Orbit = NonNullable<ReturnType<typeof fitOrbit>>;

export function orbitPose(orbit: Orbit, index: number, progress: number) {
  const start = stack[index];
  const eased = progress * progress * (3 - 2 * progress);
  const u = eased * (1 - index * 0.055 * (1 - eased));
  // Rotate fastest near the stack; the last third emphasizes outward motion.
  const angle = orbitAngle(index) - spread * Math.pow(1 - u, 1.45);
  const radius = u * (0.26 + u * (1.48 - 0.74 * u));
  const rotation = start.rotation * (1 - u) - start.tilt * Math.sin(Math.PI * u);
  const rad = rotation * Math.PI / 180;
  const halfX = (orbit.cardWidth * Math.cos(rad) + orbit.cardHeight * Math.abs(Math.sin(rad))) / 2;
  const halfY = (orbit.cardHeight * Math.cos(rad) + orbit.cardWidth * Math.abs(Math.sin(rad))) / 2;
  const x = orbit.x * radius * Math.cos(angle) + start.x * (1 - u);
  const y = orbit.y * radius * Math.sin(angle) + start.y * (1 - u);
  const maxX = orbit.width / 2 - halfX - 10;
  const maxY = orbit.height / 2 - halfY - verticalInset;
  return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)), rotation };
}
