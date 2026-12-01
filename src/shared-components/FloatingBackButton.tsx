import { useRef, useState } from "react";
import { Pressable } from "react-native";
import { Undo2 } from "lucide-react-native/icons";
import { useRouter } from "expo-router";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

const EXIT_DURATION = 240;

export const FloatingBackButton = () => {
  const router = useRouter();
  const translateX = useSharedValue(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handlePress = () => {
    if (isLeaving) return;

    setIsLeaving(true);
    translateX.value = withTiming(-160, { duration: EXIT_DURATION });
    navigationTimer.current = setTimeout(() => router.back(), EXIT_DURATION);
  };

  return (
    <Animated.View style={[animatedStyle, { position: "absolute", bottom: 24, left: 32 }]}>
      <Pressable onPress={handlePress} disabled={isLeaving} className="bg-white/75 rounded-full p-4 shadow-md">
        <Undo2 size={24} />
      </Pressable>
    </Animated.View>
  );
}
