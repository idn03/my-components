import { HORIZONTAL_PADDING, RING_STROKE_WIDTH, remainingArcPath, segmentGeometry } from '../helpers/ring-chart-geometry';
import { getContrastingIconColor } from '../helpers/ring-chart-icons';
import type { RingChartItem, RingChartLayout, RingChartTheme } from '../helpers/ring-chart-types';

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
  const center = size / 2;
  const radius = center - RING_STROKE_WIDTH / 2 - HORIZONTAL_PADDING;
  const chartItems = items.filter((item) => Number.isFinite(item.percent) && item.percent > 0);
  const total = chartItems.reduce((sum, item) => sum + item.percent, 0);
  const scale = total > 100 ? 100 / total : 1;
  const remainingPath = remainingArcPath(center, radius, total);
  let angle = -90;

  const segments = chartItems.map((item, index) => {
    const percent = item.percent * scale;
    const color = theme[index % theme.length];
    const segment = {
      item,
      color,
      iconColor: iconColor ?? getContrastingIconColor(color),
      ...segmentGeometry(center, radius, angle, percent),
    };
    angle += percent * 3.6;
    return segment;
  });

  return { center, radius, remainingPath, segments };
};
