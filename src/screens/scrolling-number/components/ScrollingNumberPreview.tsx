import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/src/shared/components';
import { ScrollingNumber } from './ScrollingNumber';

export const ScrollingNumberPreview = () => {
  const [replayKey, setReplayKey] = useState(0);
  const [width, setWidth] = useState(0);

  return (
    <View className="min-h-[270px] justify-between gap-6 rounded-xl border border-black bg-white p-6">
      <AppText variant="caption" className="font-nunito-bold uppercase tracking-[2px] text-black">
        Scrolling number
      </AppText>
      <View className="min-h-20 items-center justify-center"
        onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        {width > 0 ? <ScrollingNumber value={505000} suffix=" $" replayKey={replayKey}
          fontSize={Math.min(48, width / 5.5)} /> : null}
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Replay number animation"
        onPress={() => setReplayKey((current) => current + 1)}
        className="h-12 items-center justify-center rounded-md bg-black">
        <AppText className="font-nunito-bold text-white">Replay animation</AppText>
      </Pressable>
    </View>
  );
};
