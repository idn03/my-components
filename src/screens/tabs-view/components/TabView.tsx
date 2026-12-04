import { useRef, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { cssInterop } from 'nativewind';
import { useSharedValue } from 'react-native-reanimated';
import { TabBar } from './TabBar';

const NativePager = (props: ComponentPropsWithRef<typeof PagerView>) => <PagerView {...props} />;
const StyledPagerView = cssInterop(NativePager, { className: 'style' });

export interface TabItem {
  key: string;
  label: string;
}

export interface TabViewProps {
  items: readonly TabItem[];
  renderScene: (item: TabItem, index: number) => ReactNode;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  swipeEnabled?: boolean;
}

export const TabView = ({
  items, renderScene, initialIndex = 0, onIndexChange, swipeEnabled = true,
}: TabViewProps) => {
  const [startIndex] = useState(() => Math.max(0, Math.min(
    Number.isFinite(initialIndex) ? Math.trunc(initialIndex) : 0, items.length - 1,
  )));
  const [activeIndex, setActiveIndex] = useState(startIndex);
  const selectedIndex = useRef(startIndex);
  const pager = useRef<PagerView>(null);
  const position = useSharedValue(startIndex);

  if (items.length === 0) return null;

  return (
    <View className="flex-1 gap-4">
      <TabBar items={items} activeIndex={activeIndex} position={position}
        onSelect={(index) => pager.current?.setPage(index)} />
      <StyledPagerView ref={pager} className="flex-1" initialPage={startIndex} pageMargin={4}
        layoutDirection="ltr" scrollEnabled={swipeEnabled} keyboardDismissMode="on-drag"
        onPageScroll={({ nativeEvent }) => {
          position.value = nativeEvent.position + nativeEvent.offset;
        }}
        onPageSelected={({ nativeEvent: { position: index } }) => {
          setActiveIndex(index);
          if (selectedIndex.current !== index) {
            selectedIndex.current = index;
            onIndexChange?.(index);
          }
        }}>
        {items.map((item, index) => (
          <View key={item.key} collapsable={false} className="h-full w-full"
            accessibilityElementsHidden={index !== activeIndex}
            importantForAccessibility={index === activeIndex ? 'auto' : 'no-hide-descendants'}>
            {renderScene(item, index)}
          </View>
        ))}
      </StyledPagerView>
    </View>
  );
};
