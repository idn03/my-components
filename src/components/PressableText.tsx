import type React from 'react';
import { Pressable } from 'react-native';
import { AppText, type AppTextProps } from './AppText';

interface PressableTextProps extends AppTextProps {
  isDisabled?: boolean;
  onPress: () => void;
}

export const PressableText: React.FC<PressableTextProps> = ({
  isDisabled = false,
  onPress,
  ...textProps
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
    >
      <AppText {...textProps} />
    </Pressable>
  );
};
