import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { GestureType } from 'react-native-gesture-handler';

export interface HoneycombItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface HoneycombPoint {
  x: number;
  y: number;
  disabled?: boolean;
}

export interface HoneycombPickerProps<T extends HoneycombItem> {
  items: readonly T[];
  selectedId?: string;
  onSelect?: (item: T) => void;
  renderItem: (info: { item: T; isSelected: boolean }) => ReactNode;
  itemSize?: number;
  gap?: number;
  inverted?: boolean;
  style?: StyleProp<ViewStyle>;
  /** The enclosing ScrollView's Native gesture, so dragging the picker takes priority. */
  scrollGesture?: GestureType;
}
