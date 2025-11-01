import { Colors } from "@/constants/color";
import {
  OnboardingProvider,
  useOnboarding,
} from "@/contexts/onboarding-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  //Custom Fonts
  const [loaded] = useFonts({
    UrbanistRegular400: require("../assets/fonts/Urbanist-Regular-400.ttf"),
    UrbanistMedium500: require("../assets/fonts/Urbanist-Medium-500.ttf"),
    UrbanistSemiBold600: require("../assets/fonts/Urbanist-SemiBold-600.ttf"),
    UrbanistBold700: require("../assets/fonts/Urbanist-Bold-700.ttf"),
  });

  const { isOnboardingComplete } = useOnboarding();

  // Wait for fonts and onboarding status to load before rendering the app
  if (!loaded || isOnboardingComplete === null) {
    return null;
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: Colors.primaryBackground,
      }}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isOnboardingComplete}>
          <Stack.Screen name="(main)" />
        </Stack.Protected>
        <Stack.Protected guard={!isOnboardingComplete}>
          <Stack.Screen name="(onboarding)" />
        </Stack.Protected>
      </Stack>
    </SafeAreaView>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={styles.container}>
        <OnboardingProvider>
          <RootLayoutNav />
        </OnboardingProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
