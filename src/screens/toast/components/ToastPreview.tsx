import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components/AppText';
import { ToastMessage } from './ToastMessage';

export const ToastPreview = () => {
  const [visible, setVisible] = useState(true);
  const [notificationId, setNotificationId] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const dismiss = useCallback(() => setVisible(false), []);
  const showToast = (nextTheme: 'light' | 'dark') => {
    setTheme(nextTheme);
    setNotificationId((id) => id + 1);
    setVisible(true);
  };

  return (
    <View className="min-h-[240px] justify-between gap-6 rounded-2xl border border-black bg-white p-4">
      <View className="min-h-[88px] justify-center">
        <ToastMessage key={notificationId} visible={visible} onDismiss={dismiss}
          theme={theme} message="Your changes have been saved." />
        {!visible && (
          <AppText className="py-4 text-center text-black">
            Toast dismissed. Tap below to show it again.
          </AppText>
        )}
      </View>
      <View className="gap-3">
        <AppText className="text-center text-black">
          Closes after 4 seconds or when you tap the X.
        </AppText>
        <View className="flex-row flex-wrap gap-3">
          <Pressable accessibilityRole="button" accessibilityLabel="Show light toast"
            onPress={() => showToast('light')}
            className="min-h-12 min-w-[104px] flex-1 items-center justify-center rounded-xl border border-black bg-white px-3 py-3">
            <AppText className="font-nunito-bold text-black">Show light</AppText>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Show dark toast"
            onPress={() => showToast('dark')}
            className="min-h-12 min-w-[104px] flex-1 items-center justify-center rounded-xl border border-black bg-black px-3 py-3">
            <AppText className="font-nunito-bold text-white">Show dark</AppText>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
