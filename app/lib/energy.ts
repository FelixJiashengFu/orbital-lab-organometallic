import type { ReactionDef } from "../data/reactions";

// Illustrations have no absolute energy or time scale. Smooth interpolation
// places a horizontal tangent at every extremum, including intermediates.
export function profileAt(reaction: ReactionDef, fraction: number) {
  const [start, first, end] = reaction.energyProfile;
  const points = reaction.well ? [start, first, ...reaction.well, end] : [start, first, end];
  const x = Math.max(0, Math.min(1, fraction)) * (points.length - 1);
  const i = Math.min(Math.floor(x), points.length - 2);
  const t = x - i;
  return points[i] + (points[i+1] - points[i]) * t * t * (3 - 2*t);
}
