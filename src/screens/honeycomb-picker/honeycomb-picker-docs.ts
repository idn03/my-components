import type { ComponentPropInfo, ComponentUsageExample } from '@/src/shared/components/ComponentScreenLayout';

export const usage: ComponentUsageExample[] = [
  {
    description: 'Copy the honeycomb-picker components, hooks, and helpers folders. Configure Gesture Handler and Reanimated in the host app.',
    code: `import { useState } from 'react';
import { Text } from 'react-native';
import { HoneycombPicker } from './components/HoneycombPicker';

const items = [
  { id: 'music', label: 'Music', emoji: '🎵' },
  { id: 'health', label: 'Health', emoji: '❤️' },
  { id: 'weather', label: 'Weather', emoji: '☀️' },
];

export const Example = () => {
  const [selectedId, setSelectedId] = useState('music');
  return (
    <HoneycombPicker items={items} selectedId={selectedId}
      onSelect={item => setSelectedId(item.id)}
      renderItem={({ item }) => <Text>{item.emoji}</Text>}
      itemSize={64} gap={12} style={{ height: 360 }} />
  );
};`,
  },
  {
    description: 'Inside a ScrollView, share its Native gesture so the picker owns drags that begin within its bounds. Use a React Native ScrollView, not an already wrapped Gesture Handler ScrollView.',
    code: `const scrollGesture = useMemo(() => Gesture.Native(), []);

<GestureDetector gesture={scrollGesture}>
  <ScrollView>
    <HoneycombPicker items={items} renderItem={renderItem}
      scrollGesture={scrollGesture} />
  </ScrollView>
</GestureDetector>`,
  },
];

export const honeycombPickerProps: ComponentPropInfo[] = [
  { name: 'items', type: 'readonly T[]', description: 'Items with unique id, label, and optional disabled. Additional fields are passed to renderItem and onSelect.' },
  { name: 'selectedId', type: 'string', description: 'Controlled selection. Omit for internal selection. Invalid or disabled IDs fall back to the first enabled item without emitting onSelect.' },
  { name: 'onSelect', type: '(item: T) => void', description: 'Called once for a user selection change, including screen-reader activation. Not called on mount or external updates.' },
  { name: 'renderItem', type: '({ item: T, isSelected: boolean }) => ReactNode', description: 'Decorative content inside the circular item. Do not add nested touch controls.' },
  { name: 'itemSize', type: 'number', defaultValue: '64', description: 'Maximum bubble diameter in points, clamped to at least 44. Bubbles shrink away from the center.' },
  { name: 'gap', type: 'number', defaultValue: '12', description: 'Nonnegative spacing between neighboring full-size bubbles.' },
  { name: 'style', type: 'StyleProp<ViewStyle>', description: 'Style of the clipped grid viewport. Its default height is 360; its width follows its parent.' },
  { name: 'scrollGesture', type: 'GestureType', description: 'Native gesture wrapping the parent ScrollView. Ensures two-dimensional panning takes precedence over page scrolling.' },
];
