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
    <View className="gap-4">
      <AppText className="text-gray-500">Swipe in any direction, then release to select. Tap an icon to center it.</AppText>
      <HoneycombPicker items={honeycombPreviewItems.slice(0, count)} selectedId={selectedId}
        onSelect={item => setSelectedId(item.id)} scrollGesture={scrollGesture}
        renderItem={({ item }) => (
          <View className="h-full w-full items-center justify-center" style={{ backgroundColor: item.color }}>
            <item.Icon color="white" size={28} strokeWidth={2} />
          </View>
        )} />
      <View className="flex-row flex-wrap justify-center gap-2">
        {[0, 1, 19].map(value => (
          <Pressable key={value} onPress={() => setCount(value)} accessibilityRole="button"
            accessibilityState={{ selected: count === value }}
            className={`rounded-full px-4 py-2 ${count === value ? 'bg-slate-900' : 'bg-slate-100'}`}>
            <AppText className={count === value ? 'text-white' : 'text-slate-700'}>{value} items</AppText>
          </Pressable>
        ))}
        <Pressable accessibilityRole="button" onPress={() => setSelectedId('app-0')}
          className="rounded-full bg-slate-100 px-4 py-2">
          <AppText>Choose Health</AppText>
        </Pressable>
      </View>
    </View>
  );
};
