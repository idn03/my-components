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
        The modal is presented above the screen and dims the background with #00000025.
        Wrap the app in GestureHandlerRootView and BottomSheetModalProvider. The panel uses
        BottomSheetScrollView so longer content can scroll.
      </AppText>
    )}
  />
);
