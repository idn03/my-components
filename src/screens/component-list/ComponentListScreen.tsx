import { View } from 'react-native';
import { AppText } from '@/src/shared-components';

export const ComponentListScreen = () => {
  return (
    <View className="flex-1 gap-4 bg-white px-5 pt-14">
      <AppText variant="title">Components</AppText>
    </View>
  );
};
