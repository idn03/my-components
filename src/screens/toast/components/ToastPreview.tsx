import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components/AppText';
import { ToastMessage } from './ToastMessage';

export const ToastPreview = () => {
  const [visible, setVisible] = useState(true);
  const [notificationId, setNotificationId] = useState(0);
  const dismiss = useCallback(() => setVisible(false), []);

  return (
    <View className="min-h-[240px] justify-between gap-6 rounded-2xl border border-black bg-white p-4">
      <View className="min-h-[88px] justify-center">
        <ToastMessage key={notificationId} visible={visible} onDismiss={dismiss}
          message="Your changes have been saved." />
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
        <Pressable accessibilityRole="button" accessibilityLabel="Show toast"
          onPress={() => {
            setNotificationId((id) => id + 1);
            setVisible(true);
          }}
          className="min-h-12 items-center justify-center rounded-xl border border-black bg-white px-5 py-3">
          <AppText className="font-nunito-bold text-black">Show toast</AppText>
        </Pressable>
      </View>
    </View>
  );
};
