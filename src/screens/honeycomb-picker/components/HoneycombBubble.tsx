import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { bubbleScale } from '../helpers/honeycomb-geometry';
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
  onSelect: () => void;
  children: ReactNode;
}

export const HoneycombBubble = ({
  item, point, size, width, height, x, y, selected, onSelect, children,
}: HoneycombBubbleProps) => {
  const reducedMotion = useReducedMotion();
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
  return (
    <Animated.View accessible accessibilityRole="button" accessibilityLabel={item.label}
      accessibilityState={{ selected, disabled: !!item.disabled }}
      accessibilityActions={[{ name: 'activate', label: `Select ${item.label}` }]}
      onAccessibilityTap={item.disabled ? undefined : onSelect}
      onAccessibilityAction={event => {
        if (!item.disabled && event.nativeEvent.actionName === 'activate') onSelect();
      }}
      className={`absolute items-center justify-center overflow-hidden rounded-full border-2 ${
        selected ? 'border-white bg-slate-700' : 'border-transparent bg-slate-800'
      } ${item.disabled ? 'opacity-30' : 'opacity-100'}`}
      style={[{ width: size, height: size, left: (width - size) / 2, top: (height - size) / 2 }, animatedStyle]}>
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
        className="h-full w-full items-center justify-center">
        {children}
      </View>
    </Animated.View>
  );
};
