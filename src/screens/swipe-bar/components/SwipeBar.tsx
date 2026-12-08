import { createElement, isValidElement, useEffect, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { ArrowRight, ChevronRight } from 'lucide-react-native/icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { AppText } from '@/src/shared/components';

export interface SwipeBarProps {
  label?: string;
  onComplete: () => void;
  resetKey?: string | number;
  disabled?: boolean;
  startIcon?: LucideIcon | ReactElement;
  endIcon?: LucideIcon | ReactElement;
}

const THUMB = 52;

const renderIcon = (icon: LucideIcon | ReactElement | undefined, fallback: LucideIcon, color: string) => {
  if (isValidElement(icon)) return icon as ReactNode;
  const Icon = icon ?? fallback;
  return createElement(Icon, { size: 22, color, strokeWidth: 2.5, accessible: false });
};

export const SwipeBar = ({
  label = 'Slide to unlock', onComplete, resetKey, disabled = false,
  startIcon, endIcon,
}: SwipeBarProps) => {
  const [width, setWidth] = useState(0);
  const [complete, setComplete] = useState(false);
  const offset = useSharedValue(0);
  const limit = Math.max(0, width - THUMB - 8);

  useEffect(() => {
    offset.value = withSpring(0);
    setComplete(false);
  }, [resetKey, width, offset]);

  const measure = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const pan = Gesture.Pan()
    .enabled(!disabled && !complete)
    .onUpdate((event) => { offset.value = Math.min(limit, Math.max(0, event.translationX)); })
    .onEnd(() => {
      if (offset.value > limit * 0.78) {
        offset.value = withSpring(0);
        runOnJS(setComplete)(true);
        runOnJS(onComplete)();
      } else offset.value = withSpring(0);
    });
  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));

  return (
    <View onLayout={measure} className={`h-[68px] justify-center rounded-full bg-black p-2 ${disabled ? 'opacity-50' : ''}`}>
      <AppText pointerEvents="none" className="absolute inset-x-0 text-center font-nunito-bold text-[15px] text-white">
        {complete ? 'Unlocked' : label}
      </AppText>
      <GestureDetector gesture={pan}>
        <Animated.View style={thumbStyle} accessibilityRole="adjustable" accessibilityLabel={label}
          accessibilityHint="Swipe right to unlock" className="z-10 h-[52px] w-[52px] items-center justify-center rounded-full bg-white">
          {renderIcon(startIcon, ArrowRight, '#000000')}
        </Animated.View>
      </GestureDetector>
      <View pointerEvents="none" className="absolute right-2 h-[52px] w-[52px] items-center justify-center">
        {renderIcon(endIcon, ChevronRight, '#ffffff')}
      </View>
    </View>
  );
};
