import type { ComponentPropInfo, ComponentUsageExample } from '@/src/shared/components/ComponentScreenLayout';

export const usage: ComponentUsageExample[] = [
  {
    description: 'Each HoneycombBubble contains an icon supplied through renderItem. The preview uses Lucide icons to simulate app icons; replace them or adjust their appearance to suit your project. Copy the components, hooks, and helpers folders and configure Gesture Handler and Reanimated in the host app.',
    code: `import { useState } from 'react';
import { Heart, Music, Sun } from 'lucide-react-native';
import { HoneycombPicker } from './components/HoneycombPicker';

const items = [
  { id: 'music', label: 'Music', Icon: Music },
  { id: 'health', label: 'Health', Icon: Heart },
  { id: 'weather', label: 'Weather', Icon: Sun },
];

export const Example = () => {
  const [selectedId, setSelectedId] = useState('music');
  return (
    <HoneycombPicker items={items} selectedId={selectedId}
      onSelect={item => setSelectedId(item.id)}
      renderItem={({ item }) => <item.Icon color="white" size={28} />}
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
  { name: 'renderItem', type: '({ item: T, isSelected: boolean }) => ReactNode', description: 'Decorative content rendered in both selection states for a 250 ms crossfade. Keep rendering free of side effects and use opaque backgrounds when switching icon colors. Do not add nested touch controls.' },
  { name: 'itemSize', type: 'number', defaultValue: '64', description: 'Base bubble diameter in points, clamped to at least 44. The selected bubble is 8 points larger and has a small shadow. Bubbles shrink with distance from the selected item.' },
  { name: 'inverted', type: 'boolean', defaultValue: 'false', description: 'Swap the black and white grid background, bubble borders, and empty-state text. The surrounding area stays white with a black selection label. Match the icon colors in renderItem; the preview demonstrates this inverted palette.' },
  { name: 'gap', type: 'number', defaultValue: '12', description: 'Nonnegative spacing between neighboring full-size bubbles.' },
  { name: 'style', type: 'StyleProp<ViewStyle>', description: 'Style of the clipped grid viewport. Its default height is 360; its width follows its parent.' },
  { name: 'scrollGesture', type: 'GestureType', description: 'Native gesture wrapping the parent ScrollView. Ensures two-dimensional panning takes precedence over page scrolling.' },
];
