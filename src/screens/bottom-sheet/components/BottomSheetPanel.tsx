import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { View } from 'react-native';
import type { ReactNode, Ref } from 'react';

interface BottomSheetPanelProps {
  ref: Ref<BottomSheet>;
  snapPoints: Array<number | string>;
  children: ReactNode;
}

export const BottomSheetPanel = ({ ref, snapPoints, children }: BottomSheetPanelProps) => (
  <BottomSheet
    ref={ref}
    index={0}
    snapPoints={snapPoints}
    enableDynamicSizing={false}
    enablePanDownToClose
    backgroundStyle={{ backgroundColor: '#fffefa', borderRadius: 26 }}
    handleIndicatorStyle={{ backgroundColor: '#a9ada3', width: 38 }}
  >
    <BottomSheetScrollView className="flex-1">
      <View className="gap-3 px-5 pb-6 pt-2">{children}</View>
    </BottomSheetScrollView>
  </BottomSheet>
);
