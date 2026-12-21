import assert from "node:assert/strict";
import { orbitPose, orbitStep } from "../src/components/projectOrbit.ts";

for (const [width, cardWidth] of [[952, 390], [1392, 490], [1510, 490]]) {
  for (const count of [3, 5]) {
  const step = orbitStep(width, cardWidth, count);
  const frame = (position) => Array.from({ length: count }, (_, index) =>
    orbitPose(index, position, count, step),
  );

  for (let active = 0; active < count; active++) {
    const poses = frame(active);
    assert.deepEqual(poses[active], { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, layer: 100, side: "left" });
    assert.equal(poses.filter(({ x }) => x < 0).length, (count - 1) / 2);
    assert.equal(poses.filter(({ x }) => x > 0).length, (count - 1) / 2);
    assert.ok(poses.every(({ opacity }) => opacity === 1));
  }

  for (const poses of Array.from({ length: 201 }, (_, step) => frame(step / 50))) {
    for (const { x, rotation, scale, opacity } of poses) {
      assert.ok(Number.isFinite(x) && Math.abs(rotation) <= 12.5);
      assert.ok(scale > 0 && scale <= 1 && opacity >= 0 && opacity <= 1);
    }
  }

  const before = frame(0.499)[Math.ceil(count / 2)];
  const after = frame(0.501)[Math.ceil(count / 2)];
  assert.ok(before.x < 0 && after.x > 0);
  assert.ok(Math.max(before.opacity, after.opacity) < 0.01, "Wrapping is imperceptible");
  }
}

console.log("Orbit geometry: centered selection, balanced fan, and hidden wrap passed.");
