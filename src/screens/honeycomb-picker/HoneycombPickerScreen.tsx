import { useMemo } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { HoneycombPickerPreview } from './components/HoneycombPickerPreview';
import { honeycombPickerProps, usage } from './honeycomb-picker-docs';

export const HoneycombPickerScreen = () => {
  const scrollGesture = useMemo(() => Gesture.Native(), []);
  return (
    <ComponentScreenLayout scrollGesture={scrollGesture}
      preview={<HoneycombPickerPreview scrollGesture={scrollGesture} />}
      usage={usage} props={honeycombPickerProps}
      dependencies={[
        { name: 'React Native Gesture Handler', version: '~2.32.0' },
        { name: 'React Native Reanimated', version: '4.5.1' },
        { name: 'React Native Worklets', version: '0.10.1' },
      ]}
      notes={<AppText>
        Each HoneycombBubble contains an icon. This preview uses Lucide icons to simulate app icons.
        Replace the icons or customize their appearance through renderItem to suit your project.
        Release a drag to select the nearest enabled item. Tapping an icon centers it.
        Selection never launches an action automatically. Disabled items stay visible but cannot be selected.
        Selection colors, border width, and size transition together over 250 ms. Items farther from the selected item appear smaller. Reduced motion applies selection styling and scale immediately. Screen readers can activate labeled items.
        Keep renderItem decorative; the picker supplies selection and accessibility.
        Use unique item IDs and moderate lists: every item is mounted, without virtualization.
      </AppText>}
    />
  );
};
