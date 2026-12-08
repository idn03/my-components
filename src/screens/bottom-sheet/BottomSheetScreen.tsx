import { Linking, View } from 'react-native';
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
      <View className="gap-2">
        <AppText>
          Dynamic sizing is on by default, so the sheet fits its content. Set
          maxDynamicContentSize to cap its height. For exact heights, set
          enableDynamicSizing to false and provide snapPoints.
        </AppText>
        <AppText accessibilityRole="link" onPress={() => void Linking.openURL('https://gorhom.dev/react-native-bottom-sheet/dynamic-sizing')}
          className="text-[#355b43] underline">Gorhom: dynamic sizing guide</AppText>
        <AppText accessibilityRole="link" onPress={() => void Linking.openURL('https://gorhom.dev/react-native-bottom-sheet/props')}
          className="text-[#355b43] underline">Gorhom: full props reference</AppText>
        <AppText accessibilityRole="link" onPress={() => void Linking.openURL('https://github.com/gorhom/react-native-bottom-sheet')}
          className="text-[#355b43] underline">Gorhom: source repository</AppText>
      </View>
    )}
  />
);
