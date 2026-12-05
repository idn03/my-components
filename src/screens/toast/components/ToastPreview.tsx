import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Check } from 'lucide-react-native/icons';
import { AppText } from '@/src/shared/components/AppText';
import { ToastMessage, type ToastMessageProps } from './ToastMessage';

export const ToastPreview = () => {
  const [visible, setVisible] = useState(true);
  const [notificationId, setNotificationId] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [appearEffect, setAppearEffect] = useState<ToastMessageProps['appearEffect']>('float-in');
  const dismiss = useCallback(() => setVisible(false), []);
  const showToast = (nextTheme: 'light' | 'dark', effect: ToastMessageProps['appearEffect']) => {
    setTheme(nextTheme);
    setAppearEffect(effect);
    setNotificationId((id) => id + 1);
    setVisible(true);
  };

  return (
    <View className="min-h-[200px] justify-between gap-6 rounded-2xl bg-[#f1f0eb] p-4">
      <View className="min-h-[88px] justify-center">
        <ToastMessage key={notificationId} visible={visible} onDismiss={dismiss}
          theme={theme} appearEffect={appearEffect} leftIcon={Check}
          message="Your changes have been saved." />
        {!visible && (
          <AppText className="py-4 text-center text-black">
            Toast dismissed. Tap below to show it again.
          </AppText>
        )}
      </View>
      <View className="gap-3">
        <View className="flex-row flex-wrap gap-3">
          <Pressable accessibilityRole="button" accessibilityLabel="Show light toast"
            onPress={() => showToast('light', 'float-in')}
            className="min-h-12 min-w-[104px] flex-1 items-center justify-center">
            <AppText className="font-nunito-bold text-black">Show toast</AppText>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Show toast with wipe effect"
            onPress={() => showToast('dark', 'wipe-from-left')}
            className="min-h-12 min-w-[104px] flex-1 items-center justify-center">
            <AppText className="font-nunito-bold text-black">Wipe from left</AppText>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
