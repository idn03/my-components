import { useCallback, useEffect, useState } from 'react';
import { View, Pressable } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { ChevronsRight } from 'lucide-react-native/icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppText, LoadingState } from '@/src/shared/components';

export const HomeScreen = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setIsLoading(false);
    }, []),
  );

  const onGoToComponentList = () => {
    if (isLoading) return;
    setIsLoading(true);
    router.push('/component-list');
  };

  return (
    <View className="flex-1 gap-5 bg-white px-5 pt-10">
      <LoadingState visible={!showContent} />
      {showContent && (
        <>
          <Animated.View entering={FadeInDown.duration(650).springify()}>
            <AppText variant="title">My</AppText>
            <AppText variant="title">Components</AppText>
          </Animated.View>
          <View className="gap-2">
            <Animated.View entering={FadeInDown.duration(500).delay(350)}>
              <AppText className="self-end text-right">
                A personal collection of reusable React Native components to reuse in future projects.
              </AppText>
            </Animated.View>
            <Animated.View entering={FadeInDown.duration(500).delay(500)}>
              <Pressable
                disabled={isLoading}
                onPress={onGoToComponentList}
                className="flex-row flex-nowrap self-end items-center gap-1"
                accessibilityRole="button"
              >
                <AppText variant="content" className="font-nunito-bold">
                  Get Started
                </AppText>
                <ChevronsRight size={16} />
              </Pressable>
            </Animated.View>
          </View>
        </>
      )}
    </View>
  );
};
