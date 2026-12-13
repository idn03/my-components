import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { buildRingChartLayout } from './ringChartLayout';
import { RING_STROKE_WIDTH } from '../helpers/ring-chart-geometry';
import { renderRingChartIcon } from '../helpers/ring-chart-icons';
import type { RingChartItem, RingChartTheme } from '../helpers/ring-chart-types';

export type { RingChartItem, RingChartTheme } from '../helpers/ring-chart-types';

export interface RingChartProps {
  items: readonly RingChartItem[];
  centerContent: ReactNode;
  /** Up to four colors; item colors repeat when there are more than four items. */
  theme: RingChartTheme;
  /** Overrides automatic contrast for all icons. */
  iconColor?: string;
  /** Diameter of the chart in points. */
  size?: number;
}

export const RingChart = ({
  items,
  centerContent,
  theme,
  iconColor,
  size = 296,
}: RingChartProps) => {
  const { center, radius, remainingPath, segments } = buildRingChartLayout({
    items,
    theme,
    iconColor,
    size,
  });

  return (
    <View className="items-center">
      <View style={{ width: size, height: size }} accessibilityRole="image" accessibilityLabel="Ring chart">
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {remainingPath ? (
            <Path
              d={remainingPath}
              stroke="#00000025"
              strokeWidth={RING_STROKE_WIDTH}
              strokeLinecap="round"
              fill="none"
            />
          ) : null}
          {segments.map((segment, index) => segment.path ? (
            <Path
              key={`arc-${index}`}
              d={segment.path}
              stroke={segment.color}
              strokeWidth={RING_STROKE_WIDTH}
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
            {renderRingChartIcon(segment.item.icon, segment.iconColor, segment.iconSize)}
          </View>
        ))}
        <View
          pointerEvents="none"
          className="absolute items-center justify-center"
          style={{
            left: center - radius + RING_STROKE_WIDTH,
            top: center - radius + RING_STROKE_WIDTH,
            width: (radius - RING_STROKE_WIDTH) * 2,
            height: (radius - RING_STROKE_WIDTH) * 2,
          }}
        >
          {centerContent}
        </View>
      </View>
    </View>
  );
};
