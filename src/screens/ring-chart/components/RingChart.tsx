import { createElement, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import { AppText } from '@/src/shared/components';

const DEFAULT_THEME = ['#F4D85C', '#AFC183', '#EFA8CC', '#AFC9EA'];
const STROKE_WIDTH = 29;
const ICON_SIZE = 38;
const ARC_GAP = 7;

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

const renderIcon = (icon: RingChartItem['icon'], color: string) => {
  if (isValidElement(icon)) return icon;
  const Icon = icon as LucideIcon;
  return createElement(Icon, { size: 19, color, strokeWidth: 2.1, accessible: false });
};

export const RingChart = ({
  items,
  centerContent,
  theme = DEFAULT_THEME,
  size = 296,
}: RingChartProps) => {
  const palette = theme.filter((color) => color.trim().length > 0).slice(0, 4);
  const colors = palette.length > 0 ? palette : DEFAULT_THEME;
  const center = size / 2;
  const radius = center - ICON_SIZE / 2 - 4;
  const chartItems = items.filter((item) => Number.isFinite(item.percent) && item.percent > 0);
  const total = chartItems.reduce((sum, item) => sum + item.percent, 0);
  const scale = total > 100 ? 100 / total : 1;
  let angle = -90;

  const segments = chartItems.map((item, index) => {
    const percent = item.percent * scale;
    const sweep = Math.max(0, percent * 3.6 - ARC_GAP);
    const middle = angle + percent * 1.8;
    const point = pointAt(center, radius, middle);
    const color = colors[index % colors.length];
    const segment = {
      item,
      color,
      path: sweep > 0 ? arcPath(center, radius, angle + ARC_GAP / 2, sweep) : '',
      left: point.x - ICON_SIZE / 2,
      top: point.y - ICON_SIZE / 2,
    };
    angle += percent * 3.6;
    return segment;
  });

  return (
    <View className="items-center gap-5">
      <View style={{ width: size, height: size }} accessibilityRole="image" accessibilityLabel="Ring chart">
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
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
              width: ICON_SIZE,
              height: ICON_SIZE,
              left: segment.left,
              top: segment.top,
              backgroundColor: segment.color,
            }}
            className="items-center justify-center rounded-full border-[3px] border-[#fbf7ea]"
          >
            {renderIcon(segment.item.icon, '#30352c')}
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

      {chartItems.some((item) => item.content !== null && item.content !== undefined) ? (
        <View className="w-full flex-row flex-wrap justify-center gap-x-5 gap-y-2 px-3">
          {segments.map((segment, index) => (
            <View key={`legend-${index}`} className="min-w-[90px] flex-row items-center gap-1.5">
              <View style={{ backgroundColor: segment.color }} className="h-2 w-2 rounded-full" />
              <AppText numberOfLines={1} className="max-w-[100px] text-[12px] text-[#60615b]">
                {segment.item.content}
              </AppText>
              <AppText className="font-nunito-bold text-[12px] text-[#30352c]">
                {Math.round(segment.item.percent)}%
              </AppText>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
};
