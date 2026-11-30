import type { ReactNode } from 'react';
import { Text } from 'react-native';

type AppTextVariant = 'title' | 'subtitle' | 'content' | 'caption';

interface AppTextProps {
  variant: AppTextVariant;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<AppTextVariant, string> = {
  title: 'font-nunito-bold text-[40px]',
  subtitle: 'font-nunito text-[16px]',
  content: 'font-nunito text-[14px]',
  caption: 'font-nunito-light text-[14px]',
};

export function AppText({ variant, children, className = '' }: AppTextProps) {
  return (
    <Text className={`${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </Text>
  );
}
