import { useEffect, useEffectEvent } from 'react';
import { AccessibilityInfo, Platform, Pressable, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { X } from 'lucide-react-native/icons';
import Animated, { FadeInUp, FadeOutUp, ReduceMotion } from 'react-native-reanimated';
import { AppText } from '@/src/shared/components/AppText';
import { wipeContents, wipeFromLeft } from './toast-animations';

export interface ToastMessageProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
  theme?: 'light' | 'dark';
  appearEffect?: 'float-in' | 'wipe-from-left';
  leftIcon?: LucideIcon;
  customize?: StyleProp<ViewStyle>;
  className?: string;
}

export const ToastMessage = ({
  message, visible, onDismiss, duration = 4000, theme = 'dark',
  appearEffect = 'float-in', leftIcon: LeftIcon, customize, className,
}: ToastMessageProps) => {
  const dismissOnTimeout = useEffectEvent(onDismiss);

  useEffect(() => {
    if (!visible || !Number.isFinite(duration) || duration <= 0) return;
    const timer = setTimeout(() => dismissOnTimeout(), duration);
    return () => clearTimeout(timer);
  }, [visible, message, duration]);

  useEffect(() => {
    if (visible && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(message);
  }, [visible, message]);

  if (!visible) return null;

  const isWipe = appearEffect === 'wipe-from-left';
  const toast = (
    <Animated.View
      entering={isWipe ? wipeContents : FadeInUp.duration(280).reduceMotion(ReduceMotion.System)}
      exiting={isWipe ? undefined : FadeOutUp.duration(250).reduceMotion(ReduceMotion.System)}
      style={customize}
      className={`w-full flex-row items-center gap-2 rounded-full p-2 shadow-sm ${
        theme === 'light' ? 'bg-white' : 'bg-black'} ${className ?? ''}`}>
      <View className="min-w-0 flex-1 flex-row items-center gap-1 py-2 pl-4">
        {LeftIcon && (
          <LeftIcon size={20} color={theme === 'light' ? 'black' : 'white'}
            strokeWidth={2} accessible={false} />
        )}
        <AppText accessibilityLiveRegion="polite"
          className={`min-w-0 flex-1 text-[15px] ${
            theme === 'light' ? 'text-black' : 'text-white'}`}>
          {message}
        </AppText>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Dismiss notification"
        onPress={onDismiss} className="h-11 w-11 shrink-0 items-center justify-center">
        <X size={22} color={theme === 'light' ? 'black' : 'white'}
          strokeWidth={2} accessible={false} />
      </Pressable>
    </Animated.View>
  );

  return isWipe ? (
    <Animated.View entering={wipeFromLeft}
      exiting={FadeOutUp.duration(250).reduceMotion(ReduceMotion.System)}
      className="w-full overflow-hidden rounded-full">
      {toast}
    </Animated.View>
  ) : toast;
};
