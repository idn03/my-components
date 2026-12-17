import type { HoneycombItem, HoneycombPoint } from './honeycomb-types';

export const createHoneycombPoints = (
  items: readonly HoneycombItem[], size: number, gap: number,
): HoneycombPoint[] => {
  const columns = Math.max(1, Math.ceil(Math.sqrt(items.length)));
  const rows = Math.ceil(items.length / columns);
  const step = size + gap;
  return items.map((item, index) => {
    const row = Math.floor(index / columns);
    return {
      x: (index % columns - (columns - 1) / 2 + (row % 2) / 2) * step,
      y: (row - (rows - 1) / 2) * step * Math.sqrt(3) / 2,
      disabled: item.disabled,
    };
  });
};

export const nearestEnabledPoint = (points: readonly HoneycombPoint[], x: number, y: number) => {
  'worklet';
  let nearest = -1;
  let distance = Infinity;
  points.forEach((point, index) => {
    const next = (point.x - x) ** 2 + (point.y - y) ** 2;
    if (!point.disabled && next < distance) {
      nearest = index;
      distance = next;
    }
  });
  return nearest;
};

export const bubbleScale = (distance: number, radius: number) => {
  'worklet';
  return 1 - Math.min(1, distance / Math.max(1, radius)) * 0.45;
};

export const bubbleScaleFromSelection = (
  point: HoneycombPoint, selectedPoint: HoneycombPoint | undefined, step: number,
) => {
  'worklet';
  if (!selectedPoint) return 1;
  return bubbleScale(Math.hypot(point.x - selectedPoint.x, point.y - selectedPoint.y), step * 3);
};

export const clampOffset = (value: number, min: number, max: number) => {
  'worklet';
  return Math.max(min, Math.min(max, value));
};

export const bubbleSize = (size: number, selection: boolean | number) => {
  'worklet';
  return size + Number(selection) * 8;
};
