import { cloneElement, createElement, isValidElement } from 'react';
import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react-native';

const DARK_ICON_COLOR = '#30352c';
export const RING_STROKE_WIDTH = 29;
const ICON_SIZE = 18;
const ARC_GAP = 16;
const HORIZONTAL_PADDING = 16;

export interface RingChartItem {
  icon: LucideIcon | ReactElement;
  content: string;
  percent: number;
}

export interface RingChartSegment {
  item: RingChartItem;
  color: string;
  iconColor: string;
  path: string;
  iconSize: number;
  left: number;
  top: number;
}

export interface RingChartLayout {
  center: number;
  radius: number;
  remainingPath: string;
  segments: RingChartSegment[];
}

export type RingChartTheme =
  | readonly [string]
  | readonly [string, string]
  | readonly [string, string, string]
  | readonly [string, string, string, string];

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

const getLuminance = (color: string) => {
  const hex = color.trim().replace(/^#/, '');
  const normalized = hex.length === 3
    ? hex.split('').map((digit) => `${digit}${digit}`).join('')
    : hex.length === 8 ? hex.slice(0, 6) : hex;
  if (!/^[\da-f]{6}$/i.test(normalized)) return null;

  const [red, green, blue] = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(normalized.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const darkIconLuminance = getLuminance(DARK_ICON_COLOR) ?? 0;

const getContrastingIconColor = (background: string) => {
  const luminance = getLuminance(background);
  if (luminance === null) return DARK_ICON_COLOR;

  const darkContrast = (luminance + 0.05) / (darkIconLuminance + 0.05);
  const lightContrast = 1.05 / (luminance + 0.05);
  return lightContrast > darkContrast ? '#ffffff' : DARK_ICON_COLOR;
};

export const renderRingChartIcon = (icon: RingChartItem['icon'], color: string, size: number) => {
  if (isValidElement(icon)) {
    return cloneElement(icon as ReactElement<{ color?: string }>, { color });
  }
  const Icon = icon as LucideIcon;
  return createElement(Icon, { size, color, strokeWidth: 2.1, accessible: false });
};

interface BuildRingChartLayoutOptions {
  items: readonly RingChartItem[];
  theme: RingChartTheme;
  iconColor?: string;
  size: number;
}

export const buildRingChartLayout = ({
  items,
  theme,
  iconColor,
  size,
}: BuildRingChartLayoutOptions): RingChartLayout => {
  const colors = theme;
  const center = size / 2;
  const radius = center - RING_STROKE_WIDTH / 2 - HORIZONTAL_PADDING;
  const chartItems = items.filter((item) => Number.isFinite(item.percent) && item.percent > 0);
  const total = chartItems.reduce((sum, item) => sum + item.percent, 0);
  const scale = total > 100 ? 100 / total : 1;
  const remainingPercent = Math.max(0, 100 - Math.min(total, 100));
  const remainingStart = -90 + (100 - remainingPercent) * 3.6;
  const remainingGap = Math.min(ARC_GAP, remainingPercent * 3.6 * 0.4);
  const remainingSweep = remainingPercent * 3.6 - remainingGap;
  const remainingPath = remainingSweep > 0
    ? arcPath(center, radius, remainingStart + remainingGap / 2, remainingSweep)
    : '';
  let angle = -90;

  const segments = chartItems.map((item, index) => {
    const percent = item.percent * scale;
    const zoneDegrees = percent * 3.6;
    const gap = Math.min(ARC_GAP, zoneDegrees * 0.6);
    const sweep = Math.max(0, zoneDegrees - gap);
    const iconSize = Math.min(ICON_SIZE, RING_STROKE_WIDTH * 0.72,
      (sweep * Math.PI / 180 * radius) * 0.72);
    const iconAngle = angle + gap / 2 + (iconSize / (2 * radius)) * (180 / Math.PI);
    const point = pointAt(center, radius, iconAngle);
    const color = colors[index % colors.length];
    const segment = {
      item,
      color,
      iconColor: iconColor ?? getContrastingIconColor(color),
      path: sweep > 0 ? arcPath(center, radius, angle + gap / 2, sweep) : '',
      iconSize,
      left: point.x - iconSize / 2,
      top: point.y - iconSize / 2,
    };
    angle += percent * 3.6;
    return segment;
  });

  return { center, radius, remainingPath, segments };
};
