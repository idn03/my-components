import { useState } from 'react';
import { View } from 'react-native';
import { ArrowLeftRight, Sparkles } from 'lucide-react-native';
import { AppText, PressableText } from '@/src/shared/components';
import { FlipableCard } from './FlipableCard';

export const FlipableCardPreview = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <View className="gap-4 rounded-[28px] bg-[#f3f0e8] p-5">
      <FlipableCard
        flipped={flipped}
        onFlip={setFlipped}
        className="w-full"
        frontAccessibilityLabel="Studio Pass front. Tap to see membership details."
        backAccessibilityLabel="Studio Pass details. Tap to return to the front."
        front={(
          <View className="min-h-[228px] justify-between overflow-hidden rounded-[22px] bg-[#183b32] p-5">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <Sparkles size={18} color="#e6bd72" />
                <AppText className="font-nunito-bold text-xs uppercase tracking-[2px] text-[#f7f2e5]">
                  Fieldnotes studio
                </AppText>
              </View>
              <AppText className="font-nunito-bold text-xs text-[#e6bd72]">NO. 024</AppText>
            </View>
            <View className="gap-1">
              <AppText className="font-nunito-bold text-[32px] leading-9 text-[#f7f2e5]">
                Studio Pass
              </AppText>
              <AppText className="text-sm text-[#c8d5c8]">A little more room to make.</AppText>
            </View>
            <View className="flex-row items-center justify-between border-t border-[#547365] pt-3">
              <AppText className="font-nunito-bold text-xs uppercase tracking-[1.5px] text-[#f7f2e5]">
                Member since 2024
              </AppText>
              <ArrowLeftRight size={18} color="#e6bd72" />
            </View>
          </View>
        )}
        back={(
          <View className="min-h-[228px] justify-between overflow-hidden rounded-[22px] bg-[#e6bd72] p-5">
            <View className="flex-row items-center justify-between">
              <AppText className="font-nunito-bold text-xs uppercase tracking-[2px] text-[#183b32]">
                Your membership
              </AppText>
              <Sparkles size={18} color="#183b32" />
            </View>
            <View className="gap-3">
              <View className="flex-row items-end justify-between border-b border-[#bb9857] pb-2">
                <AppText className="text-sm text-[#315348]">Open studio visits</AppText>
                <AppText className="font-nunito-bold text-xl text-[#183b32]">04 / mo</AppText>
              </View>
              <View className="flex-row items-end justify-between">
                <AppText className="text-sm text-[#315348]">Guest passes</AppText>
                <AppText className="font-nunito-bold text-xl text-[#183b32]">02 left</AppText>
              </View>
            </View>
            <AppText className="font-nunito-bold text-xs uppercase tracking-[1.5px] text-[#315348]">
              Tap again to return
            </AppText>
          </View>
        )}
      />
      <PressableText
        onPress={() => setFlipped((value) => !value)}
        className="self-center font-nunito-bold text-[#183b32]"
      >
        {flipped ? 'Show the front' : 'Flip the card'}
      </PressableText>
    </View>
  );
};
