// Presentational tuning for the hero "Quiet Grid" blueprint field — NOT user content.
// The hero copy (name, role, tagline) still lives in data/site.js; this file only
// carries the draftsman annotations and the motion amplitudes the spec calls for.

// CAD coordinate ticks pinned at grid intersections. x/y are viewport-percent
// anchors (responsive); label is a terse authored mono annotation. Desktop-only
// detail — kept to 6 entries max so the field reads as a drawing, not a dashboard.
export const depthTicks = [
  { x: 18, y: 30, label: "01 / x:0.42" },
  { x: 78, y: 24, label: "1440×900" },
  { x: 12, y: 66, label: "grid:64" },
  { x: 86, y: 70, label: "z:0.00" },
  { x: 50, y: 14, label: "stage.ready" },
  { x: 64, y: 82, label: "0x01" },
];

// Tilt + parallax + reveal tuning. Small amplitudes = cheap + tasteful.
export const REVEAL_RADIUS = 480; // px — radius of the cursor-tracked grid reveal mask
export const MAX_TILT_X = 6; // deg — card pitch toward the cursor (rotateX)
export const MAX_TILT_Y = 8; // deg — card yaw toward the cursor (rotateY)
export const PARALLAX_NAME = 6; // px — giant name (farthest / slowest)
export const PARALLAX_GRID = 3; // px — blueprint field (mid)
export const PARALLAX_CARD = 10; // px — code card layer (nearest / most)

// Static fallback grid opacity for coarse pointer / reduced motion (no mask).
export const STATIC_GRID_OPACITY = 0.4;

// Shared spring config — mirrors CursorGlow's smoothing intent, per spec.
export const POINTER_SPRING = { stiffness: 120, damping: 20, mass: 0.5 };
