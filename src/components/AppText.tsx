import type React from 'react';
import { Text } from 'react-native';

type AppTextVariant = 'title' | 'subtitle' | 'content' | 'caption';

export interface AppTextProps {
  variant?: AppTextVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<AppTextVariant, string> = {
  title: 'font-nunito-bold text-[40px]',
  subtitle: 'font-nunito text-[16px]',
  content: 'font-nunito text-[14px]',
  caption: 'font-nunito-light text-[14px]',
};

export const AppText: React.FC<AppTextProps> = ({
  variant = 'content',
  children,
  className = '',
}) => {
  return (
    <Text className={`${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </Text>
  );
};
