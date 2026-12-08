import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { View } from 'react-native';
import type { ReactNode, Ref } from 'react';

interface BottomSheetPanelProps {
  ref: Ref<BottomSheetModal>;
  snapPoints: Array<number | string>;
  children: ReactNode;
}

const renderBackdrop = (props: BottomSheetBackdropProps) => (
  <BottomSheetBackdrop
    {...props}
    appearsOnIndex={0}
    disappearsOnIndex={-1}
    opacity={0.145}
    pressBehavior="close"
  />
);

export const BottomSheetPanel = ({ ref, snapPoints, children }: BottomSheetPanelProps) => (
  <BottomSheetModal
    ref={ref}
    index={0}
    snapPoints={snapPoints}
    enableDynamicSizing={false}
    enablePanDownToClose
    backdropComponent={renderBackdrop}
    backgroundStyle={{ backgroundColor: '#fffefa', borderRadius: 26 }}
    handleIndicatorStyle={{ backgroundColor: '#a9ada3', width: 38 }}
  >
    <BottomSheetScrollView className="flex-1">
      <View className="gap-3 px-5 pb-6 pt-2">{children}</View>
    </BottomSheetScrollView>
  </BottomSheetModal>
);
