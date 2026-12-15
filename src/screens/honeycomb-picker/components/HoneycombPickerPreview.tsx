import { useState } from 'react';
import { View } from 'react-native';
import type { GestureType } from 'react-native-gesture-handler';
import { AppText } from '@/src/shared/components';
import { honeycombPreviewItems } from '../helpers/honeycomb-preview-items';
import { HoneycombPicker } from './HoneycombPicker';

export const HoneycombPickerPreview = ({ scrollGesture }: { scrollGesture: GestureType }) => {
  const [selectedId, setSelectedId] = useState('app-9');
  return (
    <View className="gap-4 bg-white">
      <AppText className="text-black">Swipe in any direction, then release to select. Tap an icon to center it.</AppText>
      <HoneycombPicker items={honeycombPreviewItems.slice(0, 15)} selectedId={selectedId}
        onSelect={item => setSelectedId(item.id)} scrollGesture={scrollGesture}
        renderItem={({ item, isSelected }) => (
          <View className={`h-full w-full items-center justify-center ${isSelected ? 'bg-white' : 'bg-black'}`}>
            <item.Icon color={isSelected ? 'black' : 'white'} size={28} strokeWidth={2} />
          </View>
        )} />
    </View>
  );
};
