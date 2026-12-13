import { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

export interface ScrollingNumberProps {
  /** Strings preserve formatting, including separators and leading zeros. */
  value: number | string;
  suffix?: string;
  fontSize?: number;
  duration?: number;
  stagger?: number;
  color?: string;
  /** Change this value to replay the entrance animation. */
  replayKey?: number;
}

interface DigitProps {
  digit: number;
  index: number;
  fontSize: number;
  duration: number;
  stagger: number;
  color: string;
}

const Digit = ({ digit, index, fontSize, duration, stagger, color }: DigitProps) => {
  const height = Math.ceil(fontSize * 1.3);
  // A full revolution ensures that zero also visibly scrolls into place.
  const target = 10 + digit;
  const reducedMotion = useReducedMotion();
  const offset = useSharedValue(reducedMotion ? -target * height : 0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.value }],
  }));

  useEffect(() => {
    offset.value = reducedMotion ? -target * height : 0;
    if (!reducedMotion) {
      offset.value = withDelay(index * stagger, withTiming(-target * height, {
        duration,
        easing: Easing.out(Easing.cubic),
      }));
    }
    return () => cancelAnimation(offset);
  }, [duration, height, index, offset, reducedMotion, stagger, target]);

  return (
    <View style={{ height, width: fontSize * 0.65, overflow: 'hidden' }}>
      <Animated.View style={animatedStyle}>
        {Array.from({ length: target + 1 }, (_, position) => (
          <Text key={position} allowFontScaling={false} style={{
            height, lineHeight: height, fontSize, color,
            fontFamily: 'Nunito-Bold', fontVariant: ['tabular-nums'],
            textAlign: 'center', includeFontPadding: false,
          }}>
            {position % 10}
          </Text>
        ))}
      </Animated.View>
    </View>
  );
};

export const ScrollingNumber = ({
  value, suffix = '', fontSize = 40, duration = 1100,
  stagger = 70, color = '#000000', replayKey = 0,
}: ScrollingNumberProps) => {
  const formatted = String(value);
  const height = Math.ceil(fontSize * 1.3);

  return (
    <View accessible accessibilityRole="text" accessibilityLabel={`${formatted}${suffix}`}>
      <View key={`${formatted}-${replayKey}`} accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants" style={{ flexDirection: 'row', alignItems: 'center' }}>
        {Array.from(formatted).map((character, index) => /[0-9]/.test(character) ? (
          <Digit key={index} digit={Number(character)} index={index} fontSize={fontSize}
            duration={Math.max(0, duration)} stagger={Math.max(0, stagger)} color={color} />
        ) : (
          <Text key={index} allowFontScaling={false} style={{ fontSize, lineHeight: height, color }}>{character}</Text>
        ))}
        {suffix ? <Text allowFontScaling={false} style={{ fontSize, lineHeight: height, color,
          fontFamily: 'Nunito-Bold', includeFontPadding: false }}>{suffix}</Text> : null}
      </View>
    </View>
  );
};
