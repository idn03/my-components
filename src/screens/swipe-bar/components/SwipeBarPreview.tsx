import { useState } from 'react';
import { View } from 'react-native';
import { Lock, LockOpen } from 'lucide-react-native/icons';
import { PressableText } from '@/src/shared/components';
import { SwipeBar } from './SwipeBar';

export const SwipeBarPreview = () => {
  const [attempt, setAttempt] = useState(0);

  return (
    <View className="gap-5 rounded-[28px] bg-white p-5">
      <SwipeBar key={attempt} label="Slide to unlock" resetKey={attempt}
        startIcon={Lock} completeIcon={LockOpen} onComplete={() => {}} />
      <PressableText onPress={() => setAttempt((value) => value + 1)}
        className="self-center font-nunito-bold text-black">
        Try again
      </PressableText>
    </View>
  );
};
