import { View } from 'react-native';
import { Activity, Bone, Brain, Dna, Heart, Leaf } from 'lucide-react-native/icons';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { RingChart } from './components/RingChart';
import type { RingChartItem } from './components/RingChart';

const theme = ['#F4D85C', '#AFC183', '#EFA8CC', '#AFC9EA'];

const items: RingChartItem[] = [
  { icon: Bone, content: 'Strength', percent: 17 },
  { icon: Dna, content: 'Nutrition', percent: 8 },
  { icon: Activity, content: 'Movement', percent: 40 },
  { icon: Heart, content: 'Heart health', percent: 15 },
];

const usage = [{
  description: 'Give each item an icon, a short content label, and a percentage. The theme palette is optional and accepts up to four colors.',
  code: `import { Brain, Heart, Leaf } from 'lucide-react-native/icons';
import { AppText } from '@/src/shared/components';
import { RingChart } from './components/RingChart';

<RingChart
  theme={['#F4D85C', '#AFC183', '#EFA8CC', '#AFC9EA']}
  centerContent={(
    <>
      <AppText className="font-nunito-bold text-[54px] text-[#20211f]">8.8</AppText>
      <AppText className="text-[12px] text-[#77766f]">your health score</AppText>
    </>
  )}
  items={[
    { icon: Heart, content: 'Heart health', percent: 36 },
    { icon: Brain, content: 'Mindfulness', percent: 34 },
    { icon: Leaf, content: 'Recovery', percent: 30 },
  ]}
/>`,
}];

const props = [
  { name: 'items', type: 'readonly RingChartItem[]', description: 'Chart segments. Each item has an icon, a short content label, and a percentage from 0 to 100. Values above 100 in total are scaled proportionally.' },
  { name: 'items[].icon', type: 'LucideIcon | ReactElement', description: 'Small, borderless icon placed at the start of its segment. Its size is limited to fit the ring and arc.' },
  { name: 'items[].content', type: 'string', description: 'Short label shown in the legend and announced with the item icon.' },
  { name: 'items[].percent', type: 'number', description: 'Share of the ring used by this segment. Any unassigned share is drawn in translucent black.' },
  { name: 'centerContent', type: 'ReactNode', description: 'Custom content rendered in the center of the chart.' },
  { name: 'theme', type: 'readonly string[]', defaultValue: 'four soft pastel colors', description: 'Color palette for the segments. Up to four colors are used; additional items reuse the palette in order.' },
  { name: 'iconColor', type: 'string', defaultValue: 'automatic contrast', description: 'Overrides the icon color for every item. By default, icons switch between dark and white for contrast against each segment color.' },
  { name: 'size', type: 'number', defaultValue: '296', description: 'Chart diameter in points.' },
];

export const RingChartScreen = () => (
  <ComponentScreenLayout
    preview={(
      <View className="items-center rounded-[28px] bg-[#fbf7ea] px-2 py-4">
        <RingChart
          size={288}
          theme={theme}
          centerContent={(
            <View className="items-center">
              <AppText className="font-nunito-bold text-[54px] leading-[60px] text-[#20211f]">8.8</AppText>
              <AppText className="text-[12px] text-[#77766f]">your health score</AppText>
            </View>
          )}
          items={items}
        />
      </View>
    )}
    usage={usage}
    props={props}
    dependencies={[
      { name: 'React Native SVG', version: '15.16.1' },
      { name: 'Lucide React Native', version: '1.84.0' },
      { name: 'NativeWind', version: '4.2.7' },
    ]}
    notes={(
      <AppText>
        Segment lengths follow the supplied percentages, with small gaps between segments. Any share below 100% is drawn in translucent black. Icons sit at the start of each segment without a badge or border, shrink to fit short segments, and automatically switch between dark and white for contrast. Set iconColor to override that choice. The legend shows each item label and percentage.
      </AppText>
    )}
  />
);
