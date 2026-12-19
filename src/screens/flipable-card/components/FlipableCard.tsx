import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export interface FlipableCardProps {
  /** Content shown before the card is flipped. Its layout sets the card's size. */
  front: ReactNode;
  /** Content shown after the card is flipped. It fills the front face's layout. */
  back: ReactNode;
  /** Controls the card when supplied. Omit it to use the component's internal state. */
  flipped?: boolean;
  /** Initial state for an uncontrolled card. */
  defaultFlipped?: boolean;
  /** Called after the user requests a flip. */
  onFlip?: (flipped: boolean) => void;
  /** Flip duration in milliseconds. Set to zero for an immediate change. */
  flipDuration?: number;
  /** Prevents the card from flipping. */
  disabled?: boolean;
  /** NativeWind classes for the pressable card container. */
  className?: string;
  /** NativeWind classes for the front face. */
  frontClassName?: string;
  /** NativeWind classes for the back face. */
  backClassName?: string;
  /** Accessible name for the front face. */
  frontAccessibilityLabel?: string;
  /** Accessible name for the back face. */
  backAccessibilityLabel?: string;
}

export const FlipableCard = ({
  front,
  back,
  flipped,
  defaultFlipped = false,
  onFlip,
  flipDuration = 500,
  disabled = false,
  className = '',
  frontClassName = '',
  backClassName = '',
  frontAccessibilityLabel = 'Card front',
  backAccessibilityLabel = 'Card back',
}: FlipableCardProps) => {
  const [internalFlipped, setInternalFlipped] = useState(defaultFlipped);
  const isControlled = flipped !== undefined;
  const isFlipped = isControlled ? flipped : internalFlipped;
  const rotation = useSharedValue(isFlipped ? 180 : 0);
  const reducedMotion = useReducedMotion();
  const duration = Math.max(0, flipDuration);

  useEffect(() => {
    rotation.value = reducedMotion || duration === 0
      ? (isFlipped ? 180 : 0)
      : withTiming(isFlipped ? 180 : 0, { duration });

    return () => cancelAnimation(rotation);
  }, [duration, isFlipped, reducedMotion, rotation]);

  const frontStyle = useAnimatedStyle(() => ({
    backfaceVisibility: 'hidden',
    transform: [
      { perspective: 1000 },
      { rotateY: `${rotation.value}deg` },
    ],
  }));

  const backStyle = useAnimatedStyle(() => ({
    backfaceVisibility: 'hidden',
    transform: [
      { perspective: 1000 },
      { rotateY: `${rotation.value + 180}deg` },
    ],
  }));

  const handlePress: NonNullable<PressableProps['onPress']> = () => {
    if (disabled) return;
    const nextFlipped = !isFlipped;
    if (!isControlled) setInternalFlipped(nextFlipped);
    onFlip?.(nextFlipped);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFlipped ? backAccessibilityLabel : frontAccessibilityLabel}
      accessibilityHint={disabled ? undefined : 'Double tap to flip the card.'}
      accessibilityState={{ selected: isFlipped, disabled }}
      disabled={disabled}
      onPress={handlePress}
      className={`relative ${disabled ? 'opacity-60' : ''} ${className}`.trim()}
    >
      <Animated.View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className={frontClassName}
        style={frontStyle}
      >
        {front}
      </Animated.View>
      <Animated.View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className={`absolute inset-0 ${backClassName}`.trim()}
        style={backStyle}
      >
        {back}
      </Animated.View>
    </Pressable>
  );
};
