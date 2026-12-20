import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GripVertical } from 'lucide-react-native/icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { LinearTransition, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export interface DragLiftListProps<T> {
  items: T[];
  keyExtractor: (item: T) => string;
  onReorder: (items: T[]) => void;
  renderItem: (item: T, index: number) => ReactNode;
  disabled?: boolean;
  rowHeight?: number;
}

interface DragRowProps {
  index: number;
  rowHeight: number;
  disabled: boolean;
  onMove: (from: number, to: number) => void;
  children: ReactNode;
}

const DragRow = ({ index, rowHeight, disabled, onMove, children }: DragRowProps) => {
  const lift = useSharedValue(0);
  const pan = Gesture.Pan()
    .enabled(!disabled)
    .onUpdate((event) => { lift.value = event.translationY; })
    .onEnd((event) => {
      const distance = event.translationY + event.velocityY * 0.08;
      const destination = Math.max(0, Math.round(index + distance / rowHeight));
      lift.value = withTiming(0, { duration: 160 });
      if (destination !== index) runOnJS(onMove)(index, destination);
    })
    .onFinalize(() => { lift.value = withTiming(0, { duration: 160 }); });
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }],
    zIndex: lift.value === 0 ? 0 : 2,
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View layout={LinearTransition.duration(160)} style={[style, { height: rowHeight }]} className="flex-row items-center gap-3 rounded-2xl bg-white shadow-sm px-4">
        <View className="min-w-0 flex-1">{children}</View>
        <View accessible accessibilityRole="adjustable" accessibilityLabel={`Reorder item ${index + 1}`} accessibilityHint="Drag up or down to change its position" className="h-10 w-8 items-center justify-center">
          <GripVertical size={19} color="#9A9A96" strokeWidth={2.25} />
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

export const DragLiftList = <T,>({
  items, keyExtractor, onReorder, renderItem, disabled = false, rowHeight = 64,
}: DragLiftListProps<T>) => {
  useEffect(() => {
    if (__DEV__) {
      const keys = items.map(keyExtractor);
      if (new Set(keys).size !== keys.length) console.warn('DragLiftList requires unique keys from keyExtractor.');
    }
  }, [items, keyExtractor]);

  const moveItem = (from: number, to: number) => {
    const destination = Math.min(items.length - 1, Math.max(0, to));
    if (from < 0 || from >= items.length || from === destination) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(destination, 0, moved);
    onReorder(next);
  };

  return (
    <View className="gap-[8px]">
      {items.map((item, index) => (
        <DragRow key={keyExtractor(item)} index={index} rowHeight={rowHeight} disabled={disabled} onMove={moveItem}>
          {renderItem(item, index)}
        </DragRow>
      ))}
    </View>
  );
};
