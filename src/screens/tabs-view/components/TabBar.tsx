import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { AppText } from '@/src/shared/components/AppText';
import type { TabItem } from './TabView';

interface TabBarProps {
  items: readonly TabItem[];
  activeIndex: number;
  position: SharedValue<number>;
  onSelect: (index: number) => void;
}

export const TabBar = ({ items, activeIndex, position, onSelect }: TabBarProps) => {
  const scroll = useRef<ScrollView>(null);
  const [width, setWidth] = useState(0);
  const tabWidth = Math.max(width / items.length, 104);
  const indicatorStyle = useAnimatedStyle(() => ({
    width: tabWidth - 20,
    transform: [{ translateX: position.value * tabWidth + 10 }],
  }));

  useEffect(() => {
    scroll.current?.scrollTo({
      x: Math.max(0, activeIndex * tabWidth - (width - tabWidth) / 2),
      animated: true,
    });
  }, [activeIndex, tabWidth, width]);

  return (
    <View className="overflow-hidden rounded-[18px] bg-[#fafafa]"
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
      <ScrollView ref={scroll} horizontal showsHorizontalScrollIndicator={false}
        bounces={false} contentContainerClassName="relative flex-row"
        accessibilityRole="tablist">
        {items.map((item, index) => (
          <Pressable key={item.key} accessibilityRole="tab" accessibilityLabel={item.label}
            accessibilityState={{ selected: index === activeIndex }}
            onPress={() => onSelect(index)} style={{ width: tabWidth }}
            className="min-h-[76px] items-center justify-center px-3 py-5 active:opacity-60">
            <AppText className={`text-center text-[15px] ${index === activeIndex
              ? 'font-nunito-bold text-[#60615b]' : 'text-[#767771]'}`}>
              {item.label}
            </AppText>
          </Pressable>
        ))}
        <Animated.View pointerEvents="none" style={indicatorStyle}
          className="absolute bottom-0 left-0 h-[5px] rounded-t-full bg-[#60615b]" />
      </ScrollView>
    </View>
  );
};
