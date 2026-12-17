import { useMemo, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { createHoneycombPoints } from '../helpers/honeycomb-geometry';
import type { HoneycombItem, HoneycombPickerProps } from '../helpers/honeycomb-types';
import { useHoneycombGesture } from '../hooks/use-honeycomb-gesture';
import { HoneycombBubble } from './HoneycombBubble';

export const HoneycombPicker = <T extends HoneycombItem>({
  items, selectedId, onSelect, renderItem, itemSize = 64, gap = 12, inverted = false, style, scrollGesture,
}: HoneycombPickerProps<T>) => {
  const [layout, setLayout] = useState({ width: 0, height: 0 });
  const [internalId, setInternalId] = useState<string>();
  const [selectionVersion, setSelectionVersion] = useState(0);
  const size = Number.isFinite(itemSize) ? Math.max(44, itemSize) : 64;
  const spacing = Number.isFinite(gap) ? Math.max(0, gap) : 12;
  const points = useMemo(() => createHoneycombPoints(items, size, spacing), [items, size, spacing]);
  const requestedId = selectedId ?? internalId;
  const requestedIndex = items.findIndex(item => item.id === requestedId && !item.disabled);
  const selectedIndex = requestedIndex >= 0 ? requestedIndex : items.findIndex(item => !item.disabled);
  const selectedItem = items[selectedIndex];
  const selectedPoint = points[selectedIndex];
  const lastSelection = useRef(selectedItem?.id);
  lastSelection.current = selectedItem?.id;
  const select = (index: number) => {
    const item = items[index];
    if (!item || item.disabled) return;
    if (selectedId === undefined) setInternalId(item.id);
    setSelectionVersion(version => version + 1);
    if (lastSelection.current !== item.id) {
      lastSelection.current = item.id;
      onSelect?.(item);
    }
  };
  const { gesture, x, y } = useHoneycombGesture({
    points, selectedIndex, selectionVersion, ...layout, size, spacing, select, scrollGesture,
  });

  return (
    <View className="gap-3 bg-white">
      <GestureDetector gesture={gesture} touchAction="none">
        <View className={`h-[360px] overflow-hidden rounded-3xl ${inverted ? 'bg-white' : 'bg-black'}`} style={style}
          onLayout={event => {
            const { width, height } = event.nativeEvent.layout;
            setLayout(previous => previous.width === width && previous.height === height ? previous : { width, height });
          }}>
          {layout.width > 0 && items.map((item, index) => (
            <HoneycombBubble key={item.id} item={item} point={points[index]} selectedPoint={selectedPoint}
              size={size} spacing={spacing} inverted={inverted}
              {...layout} x={x} y={y} selected={selectedIndex === index} onSelect={() => select(index)}
              renderContent={isSelected => renderItem({ item, isSelected })} />
          ))}
          {!items.length && <View className="flex-1 items-center justify-center">
            <Text className={`text-sm ${inverted ? 'text-black' : 'text-white'}`}>No items available</Text>
          </View>}
        </View>
      </GestureDetector>
      <Text accessibilityLiveRegion="polite" className="text-center text-base font-semibold text-black">
        {selectedItem?.label ?? 'No selection available'}
      </Text>
    </View>
  );
};
