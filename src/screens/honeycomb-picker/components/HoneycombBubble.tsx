import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { bubbleScale, bubbleSize } from '../helpers/honeycomb-geometry';
import type { HoneycombItem, HoneycombPoint } from '../helpers/honeycomb-types';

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
  children: ReactNode;
}

export const HoneycombBubble = ({
  item, point, size, width, height, x, y, selected, inverted, onSelect, children,
}: HoneycombBubbleProps) => {
  const reducedMotion = useReducedMotion();
  const diameter = bubbleSize(size, selected);
  const animatedStyle = useAnimatedStyle(() => {
    const distance = Math.hypot(point.x + x.value, point.y + y.value);
    return {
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
        selected ? 'border-4 shadow-sm' : 'border-2 shadow-none'
      } ${item.disabled ? 'border-dashed' : 'border-solid'}`}
      style={[{ width: diameter, height: diameter, left: (width - diameter) / 2, top: (height - diameter) / 2 }, animatedStyle]}>
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
        className="h-full w-full items-center justify-center overflow-hidden rounded-full">
        {children}
      </View>
    </Animated.View>
  );
};
