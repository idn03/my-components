import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react-native';

export interface RingChartItem {
  icon: LucideIcon | ReactElement;
  content: string;
  percent: number;
}

export interface RingChartSegment {
  item: RingChartItem;
  color: string;
  iconColor: string;
  path: string;
  iconSize: number;
  left: number;
  top: number;
}

export interface RingChartLayout {
  center: number;
  radius: number;
  remainingPath: string;
  segments: RingChartSegment[];
}

export type RingChartTheme =
  | readonly [string]
  | readonly [string, string]
  | readonly [string, string, string]
  | readonly [string, string, string, string];
