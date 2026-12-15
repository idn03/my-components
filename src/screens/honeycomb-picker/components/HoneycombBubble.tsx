import { useEffect, type ReactNode } from 'react';
import Animated, { cancelAnimation, type SharedValue, useAnimatedStyle, useReducedMotion,
  useSharedValue, withTiming } from 'react-native-reanimated';
import { bubbleScale, bubbleSize } from '../helpers/honeycomb-geometry';
import type { HoneycombItem, HoneycombPoint } from '../helpers/honeycomb-types';
import { HoneycombBubbleContent } from './HoneycombBubbleContent';

interface HoneycombBubbleProps {
  item: HoneycombItem;
  point: HoneycombPoint;
  size: number;
  width: number;
  height: number;
  x: SharedValue<number>;
  y: SharedValue<number>;
  selected: boolean;
  inverted: boolean;
  onSelect: () => void;
  renderContent: (isSelected: boolean) => ReactNode;
}

export const HoneycombBubble = ({
  item, point, size, width, height, x, y, selected, inverted, onSelect, renderContent,
}: HoneycombBubbleProps) => {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(selected ? 1 : 0);
  useEffect(() => {
    progress.value = reducedMotion ? Number(selected) : withTiming(Number(selected), { duration: 250 });
    return () => cancelAnimation(progress);
  }, [progress, reducedMotion, selected]);
  const animatedStyle = useAnimatedStyle(() => {
    const diameter = bubbleSize(size, progress.value);
    const distance = Math.hypot(point.x + x.value, point.y + y.value);
    return {
      width: diameter,
      height: diameter,
      left: (width - diameter) / 2,
      top: (height - diameter) / 2,
      borderWidth: 2 + progress.value * 2,
      transform: [
        { translateX: point.x + x.value },
        { translateY: point.y + y.value },
        { scale: reducedMotion ? 1 : bubbleScale(distance, Math.min(width, height) / 2) },
      ],
    };
  });
  // Both shadow classes initialize NativeWind's variable provider on the first render.
  return (
    <Animated.View accessible accessibilityRole="button" accessibilityLabel={item.label}
      accessibilityState={{ selected, disabled: !!item.disabled }}
      accessibilityActions={[{ name: 'activate', label: `Select ${item.label}` }]}
      onAccessibilityTap={item.disabled ? undefined : onSelect}
      onAccessibilityAction={event => {
        if (!item.disabled && event.nativeEvent.actionName === 'activate') onSelect();
      }}
      className={`absolute items-center justify-center rounded-full ${
        inverted ? 'border-black bg-white' : 'border-white bg-black'
      } ${
        selected ? 'shadow-sm' : 'shadow-none'
      } ${item.disabled ? 'border-dashed' : 'border-solid'}`}
      style={animatedStyle}>
      <HoneycombBubbleContent progress={progress} renderContent={renderContent} />
    </Animated.View>
  );
};
