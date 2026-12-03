import { Slot, usePathname, useRouter, type Href } from 'expo-router';
import { View } from 'react-native';
import { FloatingNavigator } from '@/src/screens/floating-navigator/components/FloatingNavigator';

const destinations = [
  { key: '/temp', label: 'Home' },
  { key: '/temp/explore', label: 'Explore' },
  { key: '/temp/messages', label: 'Messages' },
  { key: '/temp/profile', label: 'Profile' },
  { key: '/temp/settings', label: 'Settings' },
] as const;

export default function TempLayout() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <Slot />
      <FloatingNavigator items={destinations} activeKey={pathname.replace(/\/$/, '')}
        onSelect={(key) => router.replace(key as Href)} />
    </View>
  );
}
