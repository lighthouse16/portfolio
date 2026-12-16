import assert from "node:assert/strict";
import { fitOrbit, orbitPose } from "../src/components/projectOrbit.ts";

for (const [width, height, cardWidth, cardHeight] of [[1720, 990, 460, 345], [1392, 810, 430, 324], [1318, 678, 380, 286]]) {
  const orbit = fitOrbit(width, height, cardWidth, cardHeight);
  assert.ok(orbit, `Orbit must fit ${width} × ${height}`);
  const frame = (progress) => Array.from({ length: 5 }, (_, i) => orbitPose(orbit, i, progress));
  const stacked = frame(0);
  assert.notDeepEqual(frame(0.01), stacked, "The deck responds at the start of the scroll");
  assert.ok(stacked.every(({ scale }) => Math.abs(cardWidth * scale - 310) < 1e-8), "Stacked cards are 310px wide");
  assert.ok(stacked[0].rotation <= -6 && stacked[4].rotation >= 6, "Deck fans from left tilt to right tilt");
  for (let i = 1; i < stacked.length; i++) {
    assert.ok(stacked[i].rotation - stacked[i - 1].rotation >= 3, "Each card adds a visible angle to the fan");
    assert.ok(stacked[i].x > stacked[i - 1].x && stacked[i].y > stacked[i - 1].y, "Back cards step down and right");
  }
  const settled = frame(1);
  assert.equal(settled[0].y, Math.min(...settled.map(({ y }) => y)));
  settled.forEach((pose, i) => {
    assert.ok(Math.abs(pose.rotation) < 1e-8);
    assert.ok(Math.abs(pose.x - orbit.centers[i].x) < 1e-8);
    assert.ok(Math.abs(pose.y - orbit.centers[i].y) < 1e-8);
    for (const other of settled.slice(i + 1)) {
      assert.ok(Math.abs(pose.x - other.x) - cardWidth >= 11.99 || Math.abs(pose.y - other.y) - cardHeight >= 11.99);
    }
  });
  const samples = Array.from({ length: 101 }, (_, i) => i / 100);
  const forward = samples.map(frame);
  assert.deepEqual(samples.toReversed().map(frame).reverse(), forward);
  for (const poses of forward) {
    for (const { x, y, rotation, scale } of poses) {
      const angle = rotation * Math.PI / 180;
      const dx = scale * (cardWidth * Math.cos(angle) + cardHeight * Math.abs(Math.sin(angle))) / 2;
      const dy = scale * (cardHeight * Math.cos(angle) + cardWidth * Math.abs(Math.sin(angle))) / 2;
      assert.ok(Math.abs(x) + dx < width / 2 && Math.abs(y) + dy < height / 2);
    }
  }
}
assert.equal(fitOrbit(400, 450, 246, 221), null);
console.log("Orbit geometry: fit, spacing, viewport bounds, and reversible poses passed.");
