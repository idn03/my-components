import { View } from "react-native";
import { AppText } from "@/src/shared/components";

export const HomeScreen = () => {
  return (
    <View className="flex-1 bg-white items-center justify-center">
      <AppText variant="title">Home Screen</AppText>
    </View>
  );
}