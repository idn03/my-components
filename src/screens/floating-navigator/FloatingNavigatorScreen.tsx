import { useRouter, type Href } from 'expo-router';
import { View } from 'react-native';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { FloatingNavigator } from './components/FloatingNavigator';

const items = [
  { key: '/temp', label: 'Home' },
  { key: '/temp/explore', label: 'Explore' },
  { key: '/temp/messages', label: 'Messages' },
  { key: '/temp/profile', label: 'Profile' },
  { key: '/temp/settings', label: 'Settings' },
];

const usage = [
  {
    description: 'Place FloatingNavigator beside your screen content in a full-height container.',
    code: `const items = [
  { key: '/temp', label: 'Home' },
  { key: '/temp/explore', label: 'Explore' },
];

<View className="flex-1">
  <Slot />
  <FloatingNavigator
    items={items}
    activeKey={pathname}
    onSelect={(key) => router.replace(key)}
  />
</View>`,
  },
];

const props = [
  {
    name: 'items',
    type: 'readonly FloatingNavigatorItem[]',
    description: 'Menu destinations, each with a unique key and a display label.',
  },
  {
    name: 'activeKey',
    type: 'string',
    description: 'The selected destination key. Its label and marker are highlighted.',
  },
  {
    name: 'onSelect',
    type: '(key: string) => void',
    description: 'Called with the selected key after closing the menu. Use it to navigate.',
  },
];

const dependencies = [
  { name: 'React', version: '19.2.3' },
  { name: 'React Native', version: '0.86.3' },
  { name: 'NativeWind', version: '4.2.7' },
  { name: 'Lucide React Native', version: '1.84.0' },
  { name: 'React Native Safe Area Context', version: '5.7.0' },
  { name: 'Expo Status Bar', version: '57.0.1' },
];

export const FloatingNavigatorScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <ComponentScreenLayout
        preview={(
          <AppText>
            Please look at the bottom right of the screen, the FloatingButton is there
          </AppText>
        )}
        usage={usage}
        props={props}
        dependencies={dependencies}
        notes={(
          <AppText>
            A compact floating menu for quick access to Home, Explore, Messages, Profile,
            and Settings. Tap the button to open it, then choose a destination to try the
            temporary screens. Tap the backdrop or the button again to close the menu.
          </AppText>
        )}
      />
      <FloatingNavigator items={items} activeKey="/temp"
        onSelect={(key) => router.push(key as Href)} />
    </View>
  );
};
