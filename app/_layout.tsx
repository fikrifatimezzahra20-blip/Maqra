import { Stack } from "expo-router";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { EBGaramond_400Regular, EBGaramond_600SemiBold, EBGaramond_700Bold } from "@expo-google-fonts/eb-garamond";
import { Manrope_400Regular, Manrope_600SemiBold } from "@expo-google-fonts/manrope";
import { PlayfairDisplay_600SemiBold, PlayfairDisplay_700Bold } from "@expo-google-fonts/playfair-display";
import { MaterialIcons } from '@expo/vector-icons';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    EBGaramond_400Regular,
    EBGaramond_600SemiBold,
    EBGaramond_700Bold,
    Manrope_400Regular,
    Manrope_600SemiBold,
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
    ...MaterialIcons.font,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="home" />
      <Stack.Screen name="profile" options={{ presentation: 'card' }} />
      <Stack.Screen name="book/[id]" options={{ presentation: 'transparentModal' }} />
      <Stack.Screen name="add-book" options={{ presentation: 'transparentModal' }} />
    </Stack>
  );
}
