import BottomSheet from '@gorhom/bottom-sheet';
import { Check, ChevronDown, ChevronUp, MapPin } from 'lucide-react-native/icons';
import { useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components';
import { BottomSheetPanel } from './BottomSheetPanel';

const places = ['Central Library', 'Riverside Park', 'Old Town Market'];
const snapPoints = ['48%', '86%'];

export const BottomSheetPreview = () => {
  const sheetRef = useRef<BottomSheet>(null);
  const [selectedPlace, setSelectedPlace] = useState(places[0]);

  return (
    <View className="h-[370px] overflow-hidden rounded-[28px] bg-[#e9eee8]">
      <View className="absolute left-5 right-5 top-5 z-10 gap-3">
        <View className="flex-row items-center justify-between">
          <View>
            <AppText variant="caption" className="font-nunito-bold uppercase tracking-[2px] text-[#758174]">
              Interactive preview
            </AppText>
            <AppText variant="heading" className="mt-1 text-[#27362d]">Explore nearby</AppText>
          </View>
          <View className="h-11 w-11 items-center justify-center rounded-full bg-white">
            <MapPin size={19} color="#477257" />
          </View>
        </View>
        <View className="flex-row gap-2">
          <ControlButton label="Peek" icon={<ChevronDown size={15} color="#34483a" />} onPress={() => sheetRef.current?.snapToIndex(0)} />
          <ControlButton label="Expand" icon={<ChevronUp size={15} color="#34483a" />} onPress={() => sheetRef.current?.expand()} />
          <ControlButton label="Close" onPress={() => sheetRef.current?.close()} />
        </View>
      </View>

      <BottomSheetPanel ref={sheetRef} snapPoints={snapPoints}>
        <AppText variant="caption" className="font-nunito-bold uppercase tracking-[1.5px] text-[#778477]">
          Current location
        </AppText>
        <AppText variant="heading" className="mb-3 mt-1 text-[#27362d]">Choose a place</AppText>
        <View className="gap-2">
          {places.map((place) => {
            const isSelected = selectedPlace === place;
            return (
              <Pressable key={place} accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedPlace(place)}
                className={`min-h-12 flex-row items-center justify-between rounded-2xl px-4 ${isSelected ? 'bg-[#e8f0e8]' : 'bg-[#f4f4ef]'}`}>
                <AppText className="text-[#354239]">{place}</AppText>
                {isSelected ? <Check size={17} color="#477257" /> : null}
              </Pressable>
            );
          })}
        </View>
      </BottomSheetPanel>
    </View>
  );
};

interface ControlButtonProps {
  label: string;
  icon?: React.ReactNode;
  onPress: () => void;
}

const ControlButton = ({ label, icon, onPress }: ControlButtonProps) => (
  <Pressable onPress={onPress} accessibilityRole="button"
    className="h-9 flex-row items-center justify-center gap-1 rounded-full bg-white px-3">
    {icon}
    <AppText className="font-nunito-bold text-[12px] text-[#34483a]">{label}</AppText>
  </Pressable>
);
