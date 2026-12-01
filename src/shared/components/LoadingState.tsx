import { useEffect, useState } from 'react';
import { View } from 'react-native';
import LottieView from 'lottie-react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { AppText } from './AppText';

export interface LoadingStateProps {
  visible?: boolean;
  message?: string;
  animationSize?: number;
}

interface BouncingTextProps {
  children: string;
  delay: number;
}

const lottieSource = require('@/assets/cute-boy-running.json');
const FADE_DURATION = 250;

const BouncingText: React.FC<BouncingTextProps> = ({ children, delay }) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-5, { duration: 220 }),
          withTiming(0, { duration: 220 }),
        ),
        -1,
        false,
      ),
    );

    return () => cancelAnimation(translateY);
  }, [delay, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <AppText variant="heading">{children}</AppText>
    </Animated.View>
  );
};

export const LoadingState: React.FC<LoadingStateProps> = ({
  visible = true,
  message = 'Loading',
  animationSize = 64,
}) => {
  const [isMounted, setIsMounted] = useState(visible);
  const opacity = useSharedValue(visible ? 1 : 0);

  useEffect(() => {
    if (visible) {
      setIsMounted(true);
      opacity.value = withTiming(1, { duration: FADE_DURATION, easing: Easing.out(Easing.quad) });
      return;
    }

    opacity.value = withTiming(0, { duration: FADE_DURATION, easing: Easing.in(Easing.quad) });
    const unmountTimer = setTimeout(() => setIsMounted(false), FADE_DURATION);
    return () => clearTimeout(unmountTimer);
  }, [opacity, visible]);

  const fadeStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  if (!isMounted) return null;

  return (
    <Animated.View
      style={fadeStyle}
      className="absolute bottom-6 left-8 z-50 flex-row items-end gap-2"
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`${message} in progress`}
    >
      <LottieView
        source={lottieSource}
        autoPlay
        loop
        style={{ width: animationSize, height: animationSize }}
      />
      <View className="mb-3 flex-row items-end">
        <BouncingText delay={0}>{message}</BouncingText>
        <BouncingText delay={100}>.</BouncingText>
        <BouncingText delay={200}>.</BouncingText>
        <BouncingText delay={300}>.</BouncingText>
      </View>
    </Animated.View>
  );
};
