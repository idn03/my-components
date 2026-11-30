import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { AppText, PressableText } from '../components';

export const HomeScreen = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onGoToComponentList = () => {
    if (isLoading) return;
    setIsLoading(true);
    router.push('/component-list');
  };

  return (
    <View className="flex-1 gap-5 bg-white px-5 pt-14">
      <View>
        <AppText variant="title">My</AppText>
        <AppText variant="title">Components</AppText>
      </View>
      <View className="gap-2">
        <AppText className="self-end text-right">
          A personal collection of reusable React Native components to reuse in future projects.
        </AppText>
        <PressableText
          isDisabled={isLoading}
          onPress={onGoToComponentList}
          className="text-right font-nunito-bold"
        >
          Get Started
        </PressableText>
      </View>
    </View>
  );
};
