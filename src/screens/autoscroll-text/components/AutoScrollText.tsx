import { useEffect, useState } from 'react';
import { View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { AppText } from '@/src/shared/components';

const LOOP_GAP = 32;
const SPEED_PIXELS_PER_SECOND = {
  slow: 35,
  normal: 55,
  fast: 80,
} as const;

export interface AutoScrollTextProps {
  children: string;
  icon?: LucideIcon;
  speed?: keyof typeof SPEED_PIXELS_PER_SECOND;
  isStopped?: boolean;
}

export const AutoScrollText: React.FC<AutoScrollTextProps> = ({
  children,
  icon: Icon,
  speed = 'normal',
  isStopped = false,
}) => {
  const [viewportWidth, setViewportWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);
  const translateX = useSharedValue(0);
  const canScroll = textWidth > 0 && viewportWidth > 0 && children.length > 0;
  const loopDistance = textWidth + LOOP_GAP;
  const copyCount = Math.max(2, Math.ceil(viewportWidth / loopDistance) + 2);

  useEffect(() => {
    cancelAnimation(translateX);

    if (!canScroll) {
      translateX.value = 0;
      return;
    }

    if (isStopped) return;

    const duration = (loopDistance / SPEED_PIXELS_PER_SECOND[speed]) * 1000;
    translateX.value = withRepeat(
      withTiming(-loopDistance, { duration, easing: Easing.linear }),
      -1,
      false,
    );

    return () => cancelAnimation(translateX);
  }, [canScroll, isStopped, loopDistance, speed, translateX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View className="w-full">
      <View
        className="w-full flex-row items-center gap-2"
        accessibilityLabel={children}
        accessible
      >
        {Icon ? <Icon size={18} /> : null}
        <View
          className="min-w-0 flex-1 overflow-hidden"
          onLayout={(event) => setViewportWidth(event.nativeEvent.layout.width)}
        >
          <Animated.View
            style={[
              animatedStyle,
              {
                alignSelf: 'flex-start',
                flexDirection: 'row',
                alignItems: 'center',
                gap: LOOP_GAP,
              },
            ]}
          >
            {Array.from({ length: copyCount }, (_, index) => (
              <AppText
                key={index}
                numberOfLines={1}
                ellipsizeMode="clip"
                variant="content"
                style={{ width: textWidth || undefined, flexShrink: 0 }}
                accessible={index === 0}
                importantForAccessibility={index === 0 ? 'yes' : 'no'}
              >
                {children}
              </AppText>
            ))}
          </Animated.View>
        </View>
      </View>
      <AppText
        variant="content"
        numberOfLines={1}
        onTextLayout={(event) => {
          const measuredWidth = event.nativeEvent.lines.reduce((total, line) => total + line.width, 0);
          setTextWidth(measuredWidth);
        }}
        style={{ position: 'absolute', top: 0, left: -10000, width: 10000, opacity: 0 }}
        accessible={false}
        importantForAccessibility="no"
      >
        {children}
      </AppText>
    </View>
  );
};
