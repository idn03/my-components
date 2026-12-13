export const RING_STROKE_WIDTH = 29;
const ICON_SIZE = 18;
const ARC_GAP = 16;
export const HORIZONTAL_PADDING = 16;

const pointAt = (center: number, radius: number, angle: number) => {
  const radians = (angle * Math.PI) / 180;
  return {
    x: center + radius * Math.cos(radians),
    y: center + radius * Math.sin(radians),
  };
};

const arcPath = (center: number, radius: number, start: number, sweep: number) => {
  const from = pointAt(center, radius, start);
  const to = pointAt(center, radius, start + sweep);
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${from.x} ${from.y} A ${radius} ${radius} 0 ${largeArc} 1 ${to.x} ${to.y}`;
};

export const remainingArcPath = (center: number, radius: number, total: number) => {
  const remainingPercent = Math.max(0, 100 - Math.min(total, 100));
  const remainingStart = -90 + (100 - remainingPercent) * 3.6;
  const remainingGap = Math.min(ARC_GAP, remainingPercent * 3.6 * 0.4);
  const remainingSweep = remainingPercent * 3.6 - remainingGap;
  return remainingSweep > 0
    ? arcPath(center, radius, remainingStart + remainingGap / 2, remainingSweep)
    : '';
};

export const segmentGeometry = (center: number, radius: number, angle: number, percent: number) => {
  const zoneDegrees = percent * 3.6;
  const gap = Math.min(ARC_GAP, zoneDegrees * 0.6);
  const sweep = Math.max(0, zoneDegrees - gap);
  const iconSize = Math.min(ICON_SIZE, RING_STROKE_WIDTH * 0.72,
    (sweep * Math.PI / 180 * radius) * 0.72);
  const iconAngle = angle + gap / 2 + (iconSize / (2 * radius)) * (180 / Math.PI);
  const point = pointAt(center, radius, iconAngle);
  return {
    path: sweep > 0 ? arcPath(center, radius, angle + gap / 2, sweep) : '',
    iconSize,
    left: point.x - iconSize / 2,
    top: point.y - iconSize / 2,
  };
};
