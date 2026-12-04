import { useEffect, useEffectEvent } from 'react';
import { AccessibilityInfo, Platform, Pressable } from 'react-native';
import { X } from 'lucide-react-native/icons';
import Animated, { FadeInUp, FadeOutUp, ReduceMotion } from 'react-native-reanimated';
import { AppText } from '@/src/shared/components/AppText';

export interface ToastMessageProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
  theme?: 'light' | 'dark';
}

export const ToastMessage = ({
  message, visible, onDismiss, duration = 4000, theme = 'dark',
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

  return (
    <Animated.View
      entering={FadeInUp.duration(180).reduceMotion(ReduceMotion.System)}
      exiting={FadeOutUp.duration(150).reduceMotion(ReduceMotion.System)}
      className={`w-full flex-row items-center gap-2 rounded-2xl border border-black p-2 ${
        theme === 'light' ? 'bg-white' : 'bg-black'}`}>
      <AppText accessibilityLiveRegion="polite"
        className={`min-w-0 flex-1 py-2 pl-4 text-[15px] ${
          theme === 'light' ? 'text-black' : 'text-white'}`}>
        {message}
      </AppText>
      <Pressable accessibilityRole="button" accessibilityLabel="Dismiss notification"
        onPress={onDismiss} className="h-11 w-11 shrink-0 items-center justify-center">
        <X size={22} color={theme === 'light' ? 'black' : 'white'}
          strokeWidth={2} accessible={false} />
      </Pressable>
    </Animated.View>
  );
};
