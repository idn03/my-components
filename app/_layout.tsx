import '../global.css';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Nunito-Regular': require('../assets/font/Nunito/static/Nunito-Regular.ttf'),
    'Nunito-Bold': require('../assets/font/Nunito/static/Nunito-Bold.ttf'),
    'Nunito-Light': require('../assets/font/Nunito/static/Nunito-Light.ttf'),
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <Stack screenOptions={{ headerShown: false }} />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
