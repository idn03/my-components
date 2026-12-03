import { useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { Columns3 } from 'lucide-react-native/icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/src/shared/components/AppText';

export interface FloatingNavigatorItem {
  key: string;
  label: string;
}

interface FloatingNavigatorProps {
  items: readonly FloatingNavigatorItem[];
  activeKey: string;
  onSelect: (key: string) => void;
}

interface FloatingButtonProps {
  isOpen: boolean;
  onPress: () => void;
}

const FloatingButton = ({ isOpen, onPress }: FloatingButtonProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={isOpen ? 'Close navigation' : 'Open navigation'}
    accessibilityState={{ expanded: isOpen }}
    onPress={onPress}
    className="w-[48px] h-[48px] items-center justify-center bg-white rounded-[11px] border-t-2 border-l-[3px] border-r-[3px] border-b-[6px] active:opacity-[0.65]"
  >
    <Columns3 size={22} strokeWidth={2} />
  </Pressable>
);

export const FloatingNavigator = ({ items, activeKey, onSelect }: FloatingNavigatorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const close = () => setIsOpen(false);

  return (
    <>
      <View className="absolute right-7 bottom-5">
        <FloatingButton isOpen={false} onPress={() => setIsOpen(true)} />
      </View>
      <Modal visible={isOpen} transparent animationType="fade" onRequestClose={close}
        statusBarTranslucent navigationBarTranslucent>
        <StatusBar style="dark" />
        <View className="flex-1 bg-black/75" accessibilityViewIsModal>
          <Pressable className="absolute inset-0" onPress={close}
            accessibilityRole="button" accessibilityLabel="Dismiss navigation" />
          <View className="absolute right-7 items-end justify-end"
            style={{ bottom: insets.bottom + 18, top: insets.top + 16 }}>
            <ScrollView className="grow-0 mb-3" contentContainerClassName="items-end"
              showsVerticalScrollIndicator={false} bounces={false}>
              {items.map((item) => {
                const selected = item.key === activeKey;
                return (
                  <Pressable key={item.key} accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => { close(); onSelect(item.key); }}
                    className="min-h-[43px] flex-row items-center px-1 active:opacity-[0.65]">
                    {selected && <View className="w-3 h-3 rounded bg-white mr-2" />}
                    <AppText className={`font-nunito-bold ${selected
                      ? 'text-white text-[24px] leading-8'
                      : 'text-[#d2d2d2] text-[20px] leading-7'}`}>
                      {item.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>
            <FloatingButton isOpen onPress={close} />
          </View>
        </View>
      </Modal>
    </>
  );
};
