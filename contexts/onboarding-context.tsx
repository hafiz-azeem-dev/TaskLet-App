import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface OnboardingContextType {
  isOnboardingComplete: boolean | null; // null means loading
  setOnboardingComplete: (value: boolean) => Promise<void>;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

const ONBOARDING_KEY = "@onboarding_complete";

export function OnboardingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<
    boolean | null
  >(null);

  useEffect(() => {
    // Load onboarding status on mount
    loadOnboardingStatus();
  }, []);

  const loadOnboardingStatus = async () => {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      if (value !== null) {
        setIsOnboardingComplete(value === "true");
      } else {
        setIsOnboardingComplete(false);
      }
    } catch (error) {
      console.error("Error loading onboarding status:", error);
      setIsOnboardingComplete(false);
    }
  };

  const setOnboardingComplete = async (value: boolean) => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, value.toString());
      setIsOnboardingComplete(value);
    } catch (error) {
      console.error("Error saving onboarding status:", error);
    }
  };

  return (
    <OnboardingContext.Provider
      value={{
        isOnboardingComplete,
        setOnboardingComplete,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
}
