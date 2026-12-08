import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { BottomSheetPreview } from './components/BottomSheetPreview';
import { bottomSheetProps, usage } from './bottom-sheet-docs';

export const BottomSheetScreen = () => (
  <ComponentScreenLayout
    preview={<BottomSheetPreview />}
    usage={usage}
    props={bottomSheetProps}
    dependencies={[
      { name: '@gorhom/bottom-sheet', version: '5.2.14' },
      { name: 'React Native Gesture Handler', version: '2.32.0' },
      { name: 'React Native Reanimated', version: '4.5.1' },
      { name: 'NativeWind', version: '4.2.7' },
    ]}
    notes={(
      <AppText>
        Place BottomSheet inside a parent with a bounded height and wrap the app in
        GestureHandlerRootView. Use BottomSheetScrollView for content that needs to scroll.
      </AppText>
    )}
  />
);
