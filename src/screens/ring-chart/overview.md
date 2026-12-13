# Ring Chart

`RingChart` displays percentage-sized colored segments around a center area. Each segment has an icon and an accessible content label. If the item percentages add up to less than 100, the remaining share is shown in translucent black (`#00000025`). Totals over 100 are scaled proportionally.

Pass a required palette of one to four colors with `theme`. Colors repeat in order when there are more items than colors. Segment icons sit near the start of their segment without a badge or border; their color automatically switches between dark and white for contrast.

## Usage

```tsx
import { Brain, Heart, Leaf } from 'lucide-react-native/icons';
import { AppText } from '@/src/shared/components';
import { RingChart } from './components/RingChart';

<RingChart
  theme={['#CB7087', '#EDBECA']}
  centerContent={(
    <>
      <AppText className="font-nunito-bold text-[54px] text-[#20211f]">8.8</AppText>
      <AppText className="text-[12px] text-[#77766f]">your health score</AppText>
    </>
  )}
  items={[
    { icon: Heart, content: 'Heart health', percent: 40 },
    { icon: Brain, content: 'Mindfulness', percent: 25 },
    { icon: Leaf, content: 'Recovery', percent: 15 },
  ]}
/>
```

`content` is used as an accessibility label and is not shown as visible text. To force all icons to one color, pass `iconColor`. Custom icon elements should accept a `color` prop to use automatic contrast or the override.

## Structure and customization

- `components/RingChart.tsx` is the public component. It draws the remaining track and colored SVG paths, places each icon, and centers `centerContent`.
- [ringChartLayout.ts](components/ringChartLayout.ts) filters items, scales percentages, assigns palette colors, and assembles segments in drawing order.
- [ring-chart-geometry.ts](helpers/ring-chart-geometry.ts) builds the SVG arcs and positions the icons. Adjust `RING_STROKE_WIDTH`, `ARC_GAP`, `HORIZONTAL_PADDING`, or `ICON_SIZE` here.
- [ring-chart-icons.ts](helpers/ring-chart-icons.ts) chooses a contrasting icon color and renders Lucide icons or custom React elements.
- [ring-chart-types.ts](helpers/ring-chart-types.ts) defines the item, theme, segment, and layout types. Consumers can still import `RingChartItem` and `RingChartTheme` from `RingChart.tsx`.
- `RingChart` requires a one-to-four-color `theme`. Colors cycle through items in order. Percentages below 100 leave a `#00000025` remainder; totals above 100 are normalized proportionally. Items with invalid or non-positive percentages are skipped.
- `RingChartScreen.tsx` owns only the showcase values, preview styling, usage snippet, and prop table. Change its `theme` and `items` constants to customize the example without changing the reusable chart.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly RingChartItem[]` | Required | Segments to render. Items with non-positive or non-finite percentages are skipped. Totals over 100 are scaled proportionally. |
| `items[].icon` | `LucideIcon \| ReactElement` | Required | Borderless icon positioned near the start of its segment. |
| `items[].content` | `string` | Required | Accessible label announced with the item's icon. |
| `items[].percent` | `number` | Required | Percentage assigned to the segment. A total below 100 leaves the remaining share in `#00000025`. |
| `centerContent` | `ReactNode` | Required | Custom content rendered in the center of the chart. |
| `theme` | `RingChartTheme` | Required | Palette with one to four colors. Colors repeat in order for additional items. |
| `iconColor` | `string` | Automatic contrast | Optional color override applied to all icons. |
| `size` | `number` | `296` | Width and height of the chart canvas in points. |

## Dependencies

- React Native SVG `15.16.1` for the ring paths.
- Lucide React Native `1.84.0` for icon components.
- Shared `AppText` component for the example center content (project component; no package version).
