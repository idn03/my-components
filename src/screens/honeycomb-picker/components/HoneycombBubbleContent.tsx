import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';

interface HoneycombBubbleContentProps {
  progress: SharedValue<number>;
  renderContent: (isSelected: boolean) => ReactNode;
}

export const HoneycombBubbleContent = ({ progress, renderContent }: HoneycombBubbleContentProps) => {
  const selectedStyle = useAnimatedStyle(() => ({ opacity: progress.value }));

  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
      className="h-full w-full overflow-hidden rounded-full">
      <View className="absolute inset-0 items-center justify-center">
        {renderContent(false)}
      </View>
      <Animated.View className="absolute inset-0 items-center justify-center" style={selectedStyle}>
        {renderContent(true)}
      </Animated.View>
    </View>
  );
};
