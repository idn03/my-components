import { useEffect, useRef, useState } from "react";
import { Pressable } from "react-native";
import { Undo2 } from "lucide-react-native/icons";
import { useRouter, type Href } from "expo-router";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

const EXIT_DURATION = 240;

interface FloatingBackButtonProps {
  href?: Href;
}

export const FloatingBackButton = ({ href }: FloatingBackButtonProps) => {
  const router = useRouter();
  const translateX = useSharedValue(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (navigationTimer.current !== null) clearTimeout(navigationTimer.current);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handlePress = () => {
    if (isLeaving) return;

    setIsLeaving(true);
    translateX.value = withTiming(-160, { duration: EXIT_DURATION });
    navigationTimer.current = setTimeout(() => {
      if (href) router.dismissTo(href);
      else router.back();
    }, EXIT_DURATION);
  };

  return (
    <Animated.View style={animatedStyle} className="absolute bottom-6 left-8">
      <Pressable onPress={handlePress} disabled={isLeaving}
        accessibilityRole="button" accessibilityLabel="Go back"
        className="bg-white/75 rounded-full p-4 shadow-md">
        <Undo2 size={24} />
      </Pressable>
    </Animated.View>
  );
}
