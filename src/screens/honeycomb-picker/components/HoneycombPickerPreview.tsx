import { useState } from 'react';
import { Pressable, View } from 'react-native';
import type { GestureType } from 'react-native-gesture-handler';
import { AppText } from '@/src/shared/components';
import { honeycombPreviewItems } from '../helpers/honeycomb-preview-items';
import { HoneycombPicker } from './HoneycombPicker';

export const HoneycombPickerPreview = ({ scrollGesture }: { scrollGesture: GestureType }) => {
  const [selectedId, setSelectedId] = useState('app-9');
  const [count, setCount] = useState(19);
  return (
    <View className="gap-4 bg-white">
      <AppText className="text-black">Swipe in any direction, then release to select. Tap an icon to center it.</AppText>
      <HoneycombPicker items={honeycombPreviewItems.slice(0, count)} selectedId={selectedId}
        onSelect={item => setSelectedId(item.id)} scrollGesture={scrollGesture}
        renderItem={({ item, isSelected }) => (
          <View className={`h-full w-full items-center justify-center ${isSelected ? 'bg-white' : 'bg-black'}`}>
            <item.Icon color={isSelected ? 'black' : 'white'} size={28} strokeWidth={2} />
          </View>
        )} />
      <View className="flex-row flex-wrap justify-center gap-2">
        {[0, 1, 19].map(value => (
          <Pressable key={value} onPress={() => setCount(value)} accessibilityRole="button"
            accessibilityState={{ selected: count === value }}
            className={`rounded-full border border-black px-4 py-2 ${count === value ? 'bg-black' : 'bg-white'}`}>
            <AppText className={count === value ? 'text-white' : 'text-black'}>{value} items</AppText>
          </Pressable>
        ))}
        <Pressable accessibilityRole="button" onPress={() => setSelectedId('app-0')}
          className="rounded-full border border-black bg-white px-4 py-2">
          <AppText className="text-black">Choose Health</AppText>
        </Pressable>
      </View>
    </View>
  );
};
