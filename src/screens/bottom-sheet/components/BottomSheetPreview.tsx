import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Check, ChevronUp, MapPin, X } from 'lucide-react-native/icons';
import { useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components';
import { BottomSheetPanel } from './BottomSheetPanel';

const places = ['Central Library', 'Riverside Park', 'Old Town Market'];

export const BottomSheetPreview = () => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const [selectedPlace, setSelectedPlace] = useState(places[0]);

  return (
    <View className="min-h-[270px] justify-between rounded-[28px] bg-white p-6">
      <View className="flex-row items-center justify-between">
        <View className="gap-1">
          <AppText variant="caption" className="font-nunito-bold uppercase tracking-[2px] text-black">
            Modal interaction
          </AppText>
          <AppText variant="heading" className="text-black">Explore nearby</AppText>
        </View>
        <View className="h-11 w-11 items-center justify-center rounded-full bg-white">
          <MapPin size={19} color="#000000" />
        </View>
      </View>

      <View className="gap-3">
        <AppText className="text-black">
          Open a full-screen sheet to choose a place without leaving this page.
        </AppText>
        <Pressable onPress={() => sheetRef.current?.present()} accessibilityRole="button"
          className="h-12 flex-row items-center justify-center gap-2 rounded-full bg-black px-5">
          <AppText className="font-nunito-bold text-white">Open bottom sheet</AppText>
          <ChevronUp size={17} color="#ffffff" />
        </Pressable>
      </View>

      <BottomSheetPanel ref={sheetRef}>
        <View className="flex-row items-center justify-between">
          <View className="gap-1">
            <AppText variant="caption" className="font-nunito-bold uppercase tracking-[1.5px] text-black">
              Current location
            </AppText>
            <AppText variant="heading" className="text-black">Choose a place</AppText>
          </View>
          <Pressable onPress={() => sheetRef.current?.dismiss()} accessibilityRole="button"
            accessibilityLabel="Close bottom sheet" className="h-10 w-10 items-center justify-center rounded-full bg-white">
            <X size={18} color="#000000" />
          </Pressable>
        </View>
        <View className="gap-2">
          {places.map((place) => (
            <PlaceOption key={place} place={place} selected={selectedPlace === place}
              onPress={() => setSelectedPlace(place)} />
          ))}
        </View>
        <Pressable onPress={() => sheetRef.current?.dismiss()} accessibilityRole="button"
          className="mt-2 h-12 items-center justify-center rounded-full bg-black">
          <AppText className="font-nunito-bold text-white">Use this place</AppText>
        </Pressable>
        <View className="h-5" />
      </BottomSheetPanel>
    </View>
  );
};

interface PlaceOptionProps {
  place: string;
  selected: boolean;
  onPress: () => void;
}

const PlaceOption = ({ place, selected, onPress }: PlaceOptionProps) => (
  <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
    className={`min-h-12 flex-row items-center justify-between rounded-2xl px-4 ${selected ? 'bg-black' : 'bg-white'}`}>
    <AppText className={selected ? 'text-white' : 'text-black'}>{place}</AppText>
    {selected ? <Check size={17} color="#ffffff" /> : null}
  </Pressable>
);
