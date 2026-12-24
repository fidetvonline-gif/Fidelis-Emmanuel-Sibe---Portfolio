/**
 * Pure gaze math for the hero avatar.
 * Input: pointer position normalized to -1..1 on each axis
 * (0,0 = looking straight at the visitor).
 * Output: pupil offset (px), head rotation (deg) and head shift (px),
 * all clamped so the avatar never looks broken at screen edges.
 */
export interface Gaze {
  pupilX: number;
  pupilY: number;
  headRotate: number;
  headTilt: number;
  headX: number;
  headY: number;
  browY: number;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(v) ? v : 0));

export function computeGaze(nx: number, ny: number): Gaze {
  const x = clamp(nx, -1, 1);
  const y = clamp(ny, -1, 1);
  return {
    // Pupils travel furthest — this is what sells "eyes follow you".
    pupilX: x * 7,
    pupilY: y * 4.5,
    // Head turns a few degrees toward the cursor (rotateY feel via skew-free rotate + shift).
    headRotate: x * 4,
    headTilt: y * 2.5,
    headX: x * 10,
    headY: y * 6,
    // Brows lift slightly when looking up, lower when looking down.
    browY: -y * 2,
  };
}

/** Normalize a client point against the avatar centre into -1..1. */
export function normalizePointer(
  clientX: number,
  clientY: number,
  centerX: number,
  centerY: number,
  rangeX: number,
  rangeY: number,
): { nx: number; ny: number } {
  return {
    nx: clamp((clientX - centerX) / Math.max(rangeX, 1), -1, 1),
    ny: clamp((clientY - centerY) / Math.max(rangeY, 1), -1, 1),
  };
}
