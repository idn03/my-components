import '../global.css';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Nunito-Regular': require('../assets/font/Nunito/static/Nunito-Regular.ttf'),
    'Nunito-Bold': require('../assets/font/Nunito/static/Nunito-Bold.ttf'),
    'Nunito-Light': require('../assets/font/Nunito/static/Nunito-Light.ttf'),
  });

  if (!fontsLoaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
