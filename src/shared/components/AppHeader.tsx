import { Pressable, View } from 'react-native';
import { usePathname, useRouter, type Href } from 'expo-router';
import { ArrowLeft, ArrowRight } from 'lucide-react-native/icons';
import componentCatalog from '../component-catalog.json';
import { AppText } from './AppText';

const components = [...componentCatalog].sort((a, b) => a.name.localeCompare(b.name));

export const AppHeader = () => {
  const router = useRouter();
  const pathname = usePathname();
  const currentIndex = components.findIndex((component) => component.href === pathname);

  if (currentIndex === -1) return null;

  const currentComponent = components[currentIndex];
  const previousComponent = components[(currentIndex - 1 + components.length) % components.length];
  const nextComponent = components[(currentIndex + 1) % components.length];

  return (
    <View className="gap-3">
      <AppText variant="heading" className="text-center">{currentComponent.name}</AppText>

      <View className="w-full flex-row items-center justify-between">
        <Pressable
          className="flex-row flex-nowrap items-center gap-1 py-2"
          onPress={() => router.push(previousComponent.href as Href)}
          accessibilityRole="button"
          accessibilityLabel={`Previous: ${previousComponent.name}`}
        >
          <ArrowLeft size={18} />
          <AppText className="font-nunito-bold">
            {previousComponent.name}
          </AppText>
        </Pressable>

        <Pressable
          className="flex-row flex-nowrap items-center gap-1 py-2"
          onPress={() => router.push(nextComponent.href as Href)}
          accessibilityRole="button"
          accessibilityLabel={`Next: ${nextComponent.name}`}
        >
          <AppText className="font-nunito-bold">
            {nextComponent.name}
          </AppText>
          <ArrowRight size={18} />
        </Pressable>
      </View>
    </View>
  );
};
