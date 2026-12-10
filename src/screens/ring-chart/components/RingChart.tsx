import { cloneElement, createElement, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import { AppText } from '@/src/shared/components';

const DEFAULT_THEME = ['#F4D85C', '#AFC183', '#EFA8CC', '#AFC9EA'];
const DARK_ICON_COLOR = '#30352c';
const STROKE_WIDTH = 29;
const ICON_SIZE = 18;
const ARC_GAP = 16;
const HORIZONTAL_PADDING = 16;

export interface RingChartItem {
  icon: LucideIcon | ReactElement;
  content: string;
  percent: number;
}

export interface RingChartProps {
  items: readonly RingChartItem[];
  centerContent: ReactNode;
  /** Up to four colors; item colors repeat when there are more than four items. */
  theme?: readonly string[];
  /** Overrides automatic contrast for all icons. */
  iconColor?: string;
  /** Diameter of the chart in points. */
  size?: number;
}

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

const renderIcon = (icon: RingChartItem['icon'], color: string, size: number) => {
  if (isValidElement(icon)) {
    return cloneElement(icon as ReactElement<{ color?: string }>, { color });
  }
  const Icon = icon as LucideIcon;
  return createElement(Icon, { size, color, strokeWidth: 2.1, accessible: false });
};

export const RingChart = ({
  items,
  centerContent,
  theme = DEFAULT_THEME,
  iconColor,
  size = 296,
}: RingChartProps) => {
  const palette = theme.filter((color) => color.trim().length > 0).slice(0, 4);
  const colors = palette.length > 0 ? palette : DEFAULT_THEME;
  const center = size / 2;
  const radius = center - STROKE_WIDTH / 2 - HORIZONTAL_PADDING;
  const chartItems = items.filter((item) => Number.isFinite(item.percent) && item.percent > 0);
  const total = chartItems.reduce((sum, item) => sum + item.percent, 0);
  const scale = total > 100 ? 100 / total : 1;
  const usedPercent = Math.min(total, 100);
  const remainingPercent = Math.max(0, 100 - usedPercent);
  const remainingStart = -90 + usedPercent * 3.6;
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
    const iconSize = Math.min(ICON_SIZE, STROKE_WIDTH * 0.72, (sweep * Math.PI / 180 * radius) * 0.72);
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

  return (
    <View className="items-center gap-5">
      <View style={{ width: size, height: size }} accessibilityRole="image" accessibilityLabel="Ring chart">
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {remainingPath ? (
            <Path
              d={remainingPath}
              stroke="#00000025"
              strokeWidth={STROKE_WIDTH}
              strokeLinecap="round"
              fill="none"
            />
          ) : null}
          {segments.map((segment, index) => segment.path ? (
            <Path
              key={`arc-${index}`}
              d={segment.path}
              stroke={segment.color}
              strokeWidth={STROKE_WIDTH}
              strokeLinecap="round"
              fill="none"
            />
          ) : null)}
        </Svg>
        {segments.map((segment, index) => (
          <View
            key={`icon-${index}`}
            accessible
            accessibilityRole="image"
            accessibilityLabel={`${segment.item.content}, ${segment.item.percent}%`}
            style={{
              position: 'absolute',
              width: segment.iconSize,
              height: segment.iconSize,
              left: segment.left,
              top: segment.top,
              overflow: 'hidden',
            }}
            className="items-center justify-center"
          >
            {renderIcon(segment.item.icon, segment.iconColor, segment.iconSize)}
          </View>
        ))}
        <View
          pointerEvents="none"
          className="absolute items-center justify-center"
          style={{ left: center - radius + STROKE_WIDTH, top: center - radius + STROKE_WIDTH,
            width: (radius - STROKE_WIDTH) * 2, height: (radius - STROKE_WIDTH) * 2 }}
        >
          {centerContent}
        </View>
      </View>
    </View>
  );
};
