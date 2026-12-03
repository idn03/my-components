import { View } from "react-native";
import { AppText } from "@/src/shared/components";

export const MessageScreen = () => {
  return (
    <View className="flex-1 bg-white items-center justify-center">
      <AppText variant="title">Message Screen</AppText>
    </View>
  );
}