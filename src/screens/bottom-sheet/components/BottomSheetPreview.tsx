import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Check, ChevronUp, MapPin, X } from 'lucide-react-native/icons';
import { useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components';
import { BottomSheetPanel } from './BottomSheetPanel';

const places = ['Central Library', 'Riverside Park', 'Old Town Market'];
const snapPoints = ['55%', '90%'];

export const BottomSheetPreview = () => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const [selectedPlace, setSelectedPlace] = useState(places[0]);

  return (
    <View className="min-h-[270px] justify-between rounded-[28px] bg-[#e9eee8] p-6">
      <View className="flex-row items-center justify-between">
        <View className="gap-1">
          <AppText variant="caption" className="font-nunito-bold uppercase tracking-[2px] text-[#758174]">
            Modal interaction
          </AppText>
          <AppText variant="heading" className="text-[#27362d]">Explore nearby</AppText>
        </View>
        <View className="h-11 w-11 items-center justify-center rounded-full bg-white">
          <MapPin size={19} color="#477257" />
        </View>
      </View>

      <View className="gap-3">
        <AppText className="text-[#59675d]">
          Open a full-screen sheet to choose a place without leaving this page.
        </AppText>
        <Pressable onPress={() => sheetRef.current?.present()} accessibilityRole="button"
          className="h-12 flex-row items-center justify-center gap-2 rounded-full bg-[#355b43] px-5">
          <AppText className="font-nunito-bold text-white">Open bottom sheet</AppText>
          <ChevronUp size={17} color="#ffffff" />
        </Pressable>
      </View>

      <BottomSheetPanel ref={sheetRef} snapPoints={snapPoints}>
        <View className="flex-row items-center justify-between">
          <View className="gap-1">
            <AppText variant="caption" className="font-nunito-bold uppercase tracking-[1.5px] text-[#778477]">
              Current location
            </AppText>
            <AppText variant="heading" className="text-[#27362d]">Choose a place</AppText>
          </View>
          <Pressable onPress={() => sheetRef.current?.dismiss()} accessibilityRole="button"
            accessibilityLabel="Close bottom sheet" className="h-10 w-10 items-center justify-center rounded-full bg-[#f4f4ef]">
            <X size={18} color="#354239" />
          </Pressable>
        </View>
        <View className="gap-2">
          {places.map((place) => (
            <PlaceOption key={place} place={place} selected={selectedPlace === place}
              onPress={() => setSelectedPlace(place)} />
          ))}
        </View>
        <Pressable onPress={() => sheetRef.current?.dismiss()} accessibilityRole="button"
          className="mt-2 h-12 items-center justify-center rounded-full bg-[#355b43]">
          <AppText className="font-nunito-bold text-white">Use this place</AppText>
        </Pressable>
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
    className={`min-h-12 flex-row items-center justify-between rounded-2xl px-4 ${selected ? 'bg-[#e8f0e8]' : 'bg-[#f4f4ef]'}`}>
    <AppText className="text-[#354239]">{place}</AppText>
    {selected ? <Check size={17} color="#477257" /> : null}
  </Pressable>
);
