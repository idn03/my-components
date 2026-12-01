import type React from 'react';
import { Text, type TextProps } from 'react-native';

type AppTextVariant = 'title' | 'heading' | 'content' | 'caption';

export interface AppTextProps extends TextProps {
  variant?: AppTextVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<AppTextVariant, string> = {
  title: 'font-nunito-bold text-[40px]',
  heading: 'font-nunito-bold text-[20px]',
  content: 'font-nunito text-[14px]',
  caption: 'font-nunito-light text-[14px]',
};

export const AppText: React.FC<AppTextProps> = ({
  variant = 'content',
  children,
  className = '',
  ...textProps
}) => {
  return (
    <Text {...textProps} className={`${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </Text>
  );
};
