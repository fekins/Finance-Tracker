import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface SettingsItemProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
  danger?: boolean;
}

function SettingsItem({ icon, title, subtitle, onPress, showChevron = true, danger = false }: SettingsItemProps) {
  const { theme } = useTheme();
  const textColor = danger ? theme.error : theme.text;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.settingsItem,
        { backgroundColor: theme.backgroundSecondary },
        pressed && { opacity: 0.7 },
      ]}
      onPress={onPress}
    >
      <View style={[styles.settingsIconCircle, { backgroundColor: danger ? theme.error + "20" : theme.primary + "20" }]}>
        <Feather name={icon} size={20} color={danger ? theme.error : theme.primary} />
      </View>
      <View style={styles.settingsContent}>
        <ThemedText type="body" style={[styles.settingsTitle, { color: textColor }]}>
          {title}
        </ThemedText>
        {subtitle && (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      {showChevron && <Feather name="chevron-right" size={20} color={theme.textSecondary} />}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();

  const handlePress = () => {
    Haptics.selectionAsync();
  };

  return (
    <GradientBackground colors={isDark ? ["#2A2C2E", "#1F2123"] : GradientPresets.peach}>
      <KeyboardAwareScrollViewCompat
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      >
        <View style={styles.header}>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            Your
          </ThemedText>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            Profile
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.avatarSection}>
            <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
              <Feather name="user" size={40} color="#FFFFFF" />
            </View>
            <ThemedText type="h3" style={styles.userName}>Family Account</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Managing 4 family members
            </ThemedText>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
              <ThemedText type="h3" style={{ color: theme.success }}>$3,500</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>Income</ThemedText>
            </View>
            <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
              <ThemedText type="h3" style={{ color: theme.error }}>$1,203</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>Expenses</ThemedText>
            </View>
          </View>

          <ThemedText type="h4" style={styles.sectionTitle}>Settings</ThemedText>

          <SettingsItem
            icon="bell"
            title="Notifications"
            subtitle="Manage your alerts"
            onPress={handlePress}
          />
          <SettingsItem
            icon="shield"
            title="Privacy"
            subtitle="Control your data"
            onPress={handlePress}
          />
          <SettingsItem
            icon="map-pin"
            title="Location Accuracy"
            subtitle="High precision"
            onPress={handlePress}
          />
          <SettingsItem
            icon="dollar-sign"
            title="Currency"
            subtitle="USD - United States Dollar"
            onPress={handlePress}
          />
          <SettingsItem
            icon="help-circle"
            title="Help & Support"
            onPress={handlePress}
          />

          <View style={styles.dangerSection}>
            <SettingsItem
              icon="log-out"
              title="Log Out"
              onPress={handlePress}
              showChevron={false}
              danger={true}
            />
          </View>
        </View>
      </KeyboardAwareScrollViewCompat>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing["2xl"],
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: "700",
    lineHeight: 44,
  },
  card: {
    flex: 1,
    borderTopLeftRadius: BorderRadius["3xl"],
    borderTopRightRadius: BorderRadius["3xl"],
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing["3xl"],
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  userName: {
    marginBottom: Spacing.xs,
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  settingsItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  settingsIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  settingsContent: {
    flex: 1,
  },
  settingsTitle: {
    fontWeight: "500",
  },
  dangerSection: {
    marginTop: Spacing.xl,
  },
});
