import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { View } from 'react-native';
import type { ReactNode, Ref } from 'react';

interface BottomSheetPanelBaseProps {
  ref: Ref<BottomSheetModal>;
  children: ReactNode;
  index?: number;
}

type BottomSheetPanelProps = BottomSheetPanelBaseProps & (
  | {
    enableDynamicSizing?: true;
    snapPoints?: Array<number | string>;
    maxDynamicContentSize?: number;
  }
  | {
    enableDynamicSizing: false;
    snapPoints: Array<number | string>;
    maxDynamicContentSize?: never;
  }
);

const renderBackdrop = (props: BottomSheetBackdropProps) => (
  <BottomSheetBackdrop
    {...props}
    appearsOnIndex={0}
    disappearsOnIndex={-1}
    opacity={0.145}
    pressBehavior="close"
  />
);

export const BottomSheetPanel = ({
  ref,
  children,
  index = 0,
  enableDynamicSizing = true,
  snapPoints,
  maxDynamicContentSize,
}: BottomSheetPanelProps) => (
  <BottomSheetModal
    ref={ref}
    index={index}
    snapPoints={snapPoints}
    enableDynamicSizing={enableDynamicSizing}
    maxDynamicContentSize={maxDynamicContentSize}
    enablePanDownToClose
    backdropComponent={renderBackdrop}
    backgroundStyle={{ backgroundColor: '#fffefa', borderRadius: 26 }}
    handleIndicatorStyle={{ backgroundColor: '#a9ada3', width: 38 }}
  >
    <BottomSheetScrollView>
      <View className="gap-3 px-5 pb-6 pt-2">{children}</View>
    </BottomSheetScrollView>
  </BottomSheetModal>
);
