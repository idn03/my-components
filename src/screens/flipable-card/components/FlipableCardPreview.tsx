import { useState } from 'react';
import { Image, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { AppText, PressableText } from '@/src/shared/components';
import { FlipableCard } from './FlipableCard';

const QR_PATTERN = [
  '11111110101',
  '10000010111',
  '10111010100',
  '10111010101',
  '10111010011',
  '10000010100',
  '11111110111',
  '00000000100',
  '11010111101',
  '01101100110',
  '10110111011',
];

const QrStyleMark = () => (
  <Svg width={48} height={48} viewBox="0 0 11 11" accessibilityElementsHidden>
    {QR_PATTERN.flatMap((row, y) => Array.from(row).flatMap((cell, x) => (
      cell === '1' ? [<Rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#000" />] : []
    )))}
  </Svg>
);

export const FlipableCardPreview = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <View className="gap-4 bg-white p-1">
      <FlipableCard
        flipped={flipped}
        onFlip={setFlipped}
        className="w-full"
        frontAccessibilityLabel="Newtown business card illustration. Tap to see contact details."
        backAccessibilityLabel="Takashi Inukai, designer. Tap to see the illustrated front."
        front={(
          <View className="relative h-[228px] overflow-hidden rounded-[9px] border border-black bg-white">
            <AppText className="absolute left-3 top-4 font-nunito-bold text-[10px] leading-[13px] tracking-[2px] text-black">
              {'N\nE\nW\nT\nO\nW\nN'}
            </AppText>
            <Image
              source={require('../assets/portrait.jpg')}
              resizeMode="contain"
              accessible={false}
              pointerEvents="none"
              className="absolute bottom-0 right-4 h-[228px] w-[190px]"
            />
          </View>
        )}
        back={(
          <View className="min-h-[228px] justify-between rounded-[9px] border border-black bg-white px-5 py-4">
            <View className="flex-row items-start justify-between">
              <AppText className="font-nunito-bold text-[10px] leading-[13px] tracking-[2px] text-black">
                {'N\nE\nW\nT\nO\nW\nN'}
              </AppText>
              <AppText className="pt-1 text-[11px] text-black">https://newtown.tokyo</AppText>
            </View>
            <AppText className="self-center font-nunito-bold text-[23px] text-black">
              Takashi Inukai
            </AppText>
            <View className="flex-row items-end justify-between">
              <AppText className="text-[11px] leading-[16px] text-black">
                {'Takashi Inukai\nDesigner\nsample@mail.sample'}
              </AppText>
              <View className="border border-black bg-white p-[2px]">
                <QrStyleMark />
              </View>
            </View>
          </View>
        )}
      />
      <PressableText
        onPress={() => setFlipped((value) => !value)}
        className="self-center font-nunito-bold text-black"
      >
        {flipped ? 'Show illustrated side' : 'View contact side'}
      </PressableText>
    </View>
  );
};
