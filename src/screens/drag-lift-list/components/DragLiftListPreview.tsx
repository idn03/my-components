import { useState } from 'react';
import { View } from 'react-native';
import { AppText } from '@/src/shared/components';
import { DragLiftList } from './DragLiftList';

interface PreviewTask { id: string; title: string; detail: string; }

const initialTasks: PreviewTask[] = [
  { id: '01', title: 'Gather references', detail: 'Collect ideas and inspiration' },
  { id: '02', title: 'Sketch the first pass', detail: 'Explore a few directions' },
  { id: '03', title: 'Polish the details', detail: 'Tune spacing and color' },
  { id: '04', title: 'Share for feedback', detail: 'Send the final preview' },
];

export const DragLiftListPreview = () => {
  const [items, setItems] = useState(initialTasks);

  return (
    <View className="gap-4 rounded-[28px] bg-[#F1F1EE] p-5">
      <View className="flex-row items-end justify-between px-1">
        <View className="gap-1">
          <AppText className="font-nunito-bold text-[19px] text-[#20211F]">Today’s flow</AppText>
          <AppText className="font-nunito text-[13px] text-[#777873]">Hold a grip and lift to reorder</AppText>
        </View>
        <AppText className="font-nunito-bold text-[12px] text-[#777873]">{items.length} STEPS</AppText>
      </View>
      <DragLiftList items={items} keyExtractor={item => item.id} onReorder={setItems}
        renderItem={item => (
          <View className="h-16 flex-row items-center gap-3">
            <View className="h-9 w-9 items-center justify-center rounded-xl bg-[#F0F0ED]">
              <AppText className="font-nunito-bold text-[12px] text-[#62635E]">{item.id}</AppText>
            </View>
            <View className="flex-1 gap-0.5">
              <AppText className="font-nunito-bold text-[14px] text-[#20211F]">{item.title}</AppText>
              <AppText className="font-nunito text-[11px] text-[#858680]">{item.detail}</AppText>
            </View>
          </View>
        )} />
      <AppText className="px-1 text-center font-nunito text-[11px] text-[#858680]">Your order is saved as you move each step.</AppText>
    </View>
  );
};
