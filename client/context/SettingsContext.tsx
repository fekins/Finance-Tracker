import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Settings {
  notificationsEnabled: boolean;
  privacyMode: "public" | "friends" | "private";
  locationAccuracy: "high" | "medium" | "low";
  currency: "USD" | "EUR" | "GBP" | "CAD" | "AUD";
  familyName: string;
  familyMemberCount: number;
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => Promise<void>;
  isLoading: boolean;
}

const defaultSettings: Settings = {
  notificationsEnabled: true,
  privacyMode: "friends",
  locationAccuracy: "high",
  currency: "USD",
  familyName: "Family Account",
  familyMemberCount: 1,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const SETTINGS_KEY = "@family_tracker_settings";

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedSettings = await AsyncStorage.getItem(SETTINGS_KEY);
      if (storedSettings) {
        setSettings({ ...defaultSettings, ...JSON.parse(storedSettings) });
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSettings = async (updates: Partial<Settings>) => {
    try {
      const newSettings = { ...settings, ...updates };
      setSettings(newSettings);
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, isLoading }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}

export const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "C$",
  AUD: "A$",
};

export const currencyNames: Record<string, string> = {
  USD: "USD - United States Dollar",
  EUR: "EUR - Euro",
  GBP: "GBP - British Pound",
  CAD: "CAD - Canadian Dollar",
  AUD: "AUD - Australian Dollar",
};

export const locationAccuracyLabels: Record<string, string> = {
  high: "High precision",
  medium: "Balanced",
  low: "Battery saver",
};

export const privacyModeLabels: Record<string, string> = {
  public: "Public",
  friends: "Family only",
  private: "Private",
};
