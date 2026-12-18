import { View } from 'react-native';
import { Activity, Bone, Dna, Heart } from 'lucide-react-native/icons';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { RingChart } from './components/RingChart';
import type { RingChartItem, RingChartTheme } from './components/RingChart';

const theme: RingChartTheme = ['#CB7087', '#EDBECA', '#FFD6DC', '#EECAC1'];

const items: RingChartItem[] = [
  { icon: Bone, content: 'Strength', percent: 17 },
  { icon: Dna, content: 'Nutrition', percent: 8 },
  { icon: Activity, content: 'Movement', percent: 40 },
  { icon: Heart, content: 'Heart health', percent: 22 },
];

const usage = [{
  description: 'Give each segment an icon, an accessible content label, and a percentage. The chart picks a contrasting icon color automatically; any unassigned percentage appears as a muted ring.',
  code: `import { Brain, Heart, Leaf } from 'lucide-react-native/icons';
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
/>`,
}];

const props = [
  { name: 'items', type: 'readonly RingChartItem[]', description: 'Segments to render. Items with non-positive or non-finite percentages are skipped. When the total exceeds 100, values are scaled proportionally.' },
  { name: 'items[].icon', type: 'LucideIcon | ReactElement', description: 'Small, borderless icon placed near the start of its segment. Lucide icons receive the automatic contrast color; custom elements should accept a color prop.' },
  { name: 'items[].content', type: 'string', description: 'Accessible label announced with the item icon. It is not rendered as visible text.' },
  { name: 'items[].percent', type: 'number', description: 'Percentage of the ring assigned to this segment. A total below 100 leaves the remaining share in #00000025.' },
  { name: 'centerContent', type: 'ReactNode', description: 'Custom content rendered in the center of the chart.' },
  { name: 'theme', type: 'RingChartTheme', description: 'Required palette with one to four colors. Colors repeat in order when there are more items.' },
  { name: 'iconColor', type: 'string', defaultValue: 'automatic contrast', description: 'Optional color override applied to every icon. If omitted, each icon uses white or dark ink based on its segment color.' },
  { name: 'size', type: 'number', defaultValue: '296', description: 'Width and height of the chart canvas in points. The ring is inset to leave horizontal breathing room.' },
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
        {`Segment lengths follow the supplied percentages, with gaps between segments.
A total below 100% leaves a muted remainder ring; totals above 100% are scaled proportionally.
Icons sit near the start of each segment without a badge or border, shrink to fit, and automatically switch between dark and white for contrast.
Set iconColor to force one icon color across all segments.`}
      </AppText>
    )}
  />
);
