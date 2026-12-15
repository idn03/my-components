import { useEffect, type ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion,
  useSharedValue, withTiming } from 'react-native-reanimated';

interface HoneycombBubbleContentProps {
  selected: boolean;
  renderContent: (isSelected: boolean) => ReactNode;
}

export const HoneycombBubbleContent = ({ selected, renderContent }: HoneycombBubbleContentProps) => {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(selected ? 1 : 0);
  const selectedStyle = useAnimatedStyle(() => ({ opacity: progress.value }));

  useEffect(() => {
    progress.value = reducedMotion ? Number(selected) : withTiming(Number(selected), { duration: 250 });
    return () => cancelAnimation(progress);
  }, [progress, reducedMotion, selected]);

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
