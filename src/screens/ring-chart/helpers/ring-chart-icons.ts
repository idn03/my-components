import { cloneElement, createElement, isValidElement } from 'react';
import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react-native';
import type { RingChartItem } from './ring-chart-types';

const DARK_ICON_COLOR = '#30352c';

const getLuminance = (color: string) => {
  const hex = color.trim().replace(/^#/, '');
  const normalized = hex.length === 3
    ? hex.split('').map((digit) => `${digit}${digit}`).join('')
    : hex.length === 8 ? hex.slice(0, 6) : hex;
  if (!/^[\da-f]{6}$/i.test(normalized)) return null;

  const [red, green, blue] = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(normalized.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const darkIconLuminance = getLuminance(DARK_ICON_COLOR) ?? 0;

export const getContrastingIconColor = (background: string) => {
  const luminance = getLuminance(background);
  if (luminance === null) return DARK_ICON_COLOR;

  const darkContrast = (luminance + 0.05) / (darkIconLuminance + 0.05);
  const lightContrast = 1.05 / (luminance + 0.05);
  return lightContrast > darkContrast ? '#ffffff' : DARK_ICON_COLOR;
};

export const renderRingChartIcon = (icon: RingChartItem['icon'], color: string, size: number) => {
  if (isValidElement(icon)) {
    return cloneElement(icon as ReactElement<{ color?: string }>, { color });
  }
  const Icon = icon as LucideIcon;
  return createElement(Icon, { size, color, strokeWidth: 2.1, accessible: false });
};
