import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components';
import { ScrollingNumber, type ScrollingNumberProps } from './ScrollingNumber';

export const ScrollingNumberPreview = () => {
  const [replayKey, setReplayKey] = useState(0);
  const [direction, setDirection] = useState<NonNullable<ScrollingNumberProps['direction']>>('bottom-to-top');
  const [width, setWidth] = useState(0);

  return (
    <View className="min-h-[270px] justify-between gap-6 rounded-xl border border-black bg-white p-6">
      <AppText variant="caption" className="font-nunito-bold uppercase tracking-[2px] text-black">
        Scrolling number
      </AppText>
      <View className="min-h-20 items-center justify-center"
        onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        {width > 0 ? <ScrollingNumber value={505000} suffix=" $" direction={direction} replayKey={replayKey}
          fontSize={Math.min(48, width / 5.5)} /> : null}
      </View>
      <View className="flex-row gap-2">
        {(['bottom-to-top', 'top-to-bottom'] as const).map((option) => (
          <Pressable key={option} accessibilityRole="button"
            accessibilityState={{ selected: direction === option }}
            onPress={() => setDirection(option)}
            className={`min-h-11 flex-1 items-center justify-center rounded-md border border-black px-2 ${direction === option ? 'bg-black' : 'bg-white'}`}>
            <AppText className={direction === option ? 'text-white' : 'text-black'}>
              {option === 'bottom-to-top' ? 'Bottom to top' : 'Top to bottom'}
            </AppText>
          </Pressable>
        ))}
      </View>
      <Pressable accessibilityRole="button"  accessibilityLabel="Replay number animation"
        onPress={() => setReplayKey((current) => current + 1)}
        className="h-12 items-center justify-center rounded-md bg-black">
        <AppText className="font-nunito-bold text-white">Replay animation</AppText>
      </Pressable>
    </View>
  );
};
