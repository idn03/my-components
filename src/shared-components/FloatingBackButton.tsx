import { Pressable } from "react-native";
import { Undo2 } from "lucide-react-native/icons";
import { useRouter } from "expo-router";

export const FloatingBackButton = () => {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.back()} className="bg-white/75 rounded-full p-4 absolute bottom-6 left-8 shadow-md">
      <Undo2 size={24} />
    </Pressable>
  );
}