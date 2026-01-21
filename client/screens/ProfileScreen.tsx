import React, { useState } from "react";
import { View, StyleSheet, Pressable, Modal, Alert, Switch, TextInput, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as WebBrowser from "expo-web-browser";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useBudget } from "@/context/BudgetContext";
import {
  useSettings,
  currencyNames,
  locationAccuracyLabels,
  privacyModeLabels,
} from "@/context/SettingsContext";
import { Spacing, BorderRadius } from "@/constants/theme";

interface SettingsItemProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
  danger?: boolean;
  rightElement?: React.ReactNode;
}

function SettingsItem({
  icon,
  title,
  subtitle,
  onPress,
  showChevron = true,
  danger = false,
  rightElement,
}: SettingsItemProps) {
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
      <View
        style={[
          styles.settingsIconCircle,
          { backgroundColor: danger ? theme.error + "20" : theme.primary + "20" },
        ]}
      >
        <Feather name={icon} size={20} color={danger ? theme.error : theme.primary} />
      </View>
      <View style={styles.settingsContent}>
        <ThemedText type="body" style={[styles.settingsTitle, { color: textColor }]}>
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      {rightElement ? rightElement : null}
      {showChevron && !rightElement ? (
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      ) : null}
    </Pressable>
  );
}

type ModalType = "privacy" | "location" | "currency" | "family" | null;

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const { getTotalIncome, getTotalExpenses, clearAllTransactions } = useBudget();
  const { settings, updateSettings } = useSettings();

  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [editFamilyName, setEditFamilyName] = useState(settings.familyName);
  const [editMemberCount, setEditMemberCount] = useState(String(settings.familyMemberCount));

  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();

  const handleToggleNotifications = async () => {
    Haptics.selectionAsync();
    await updateSettings({ notificationsEnabled: !settings.notificationsEnabled });
  };

  const handlePrivacyChange = async (mode: "public" | "friends" | "private") => {
    Haptics.selectionAsync();
    await updateSettings({ privacyMode: mode });
    setActiveModal(null);
  };

  const handleLocationChange = async (accuracy: "high" | "medium" | "low") => {
    Haptics.selectionAsync();
    await updateSettings({ locationAccuracy: accuracy });
    setActiveModal(null);
  };

  const handleCurrencyChange = async (currency: "USD" | "EUR" | "GBP" | "CAD" | "AUD") => {
    Haptics.selectionAsync();
    await updateSettings({ currency });
    setActiveModal(null);
  };

  const handleSaveFamilyInfo = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await updateSettings({
      familyName: editFamilyName || "Family Account",
      familyMemberCount: parseInt(editMemberCount) || 1,
    });
    setActiveModal(null);
  };

  const handleClearData = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Alert.alert(
      "Clear All Data",
      "This will delete all your transactions and reset the app. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear Data",
          style: "destructive",
          onPress: async () => {
            await clearAllTransactions();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ]
    );
  };

  const renderOptionItem = (
    label: string,
    isSelected: boolean,
    onPress: () => void
  ) => (
    <Pressable
      key={label}
      style={[
        styles.optionItem,
        { backgroundColor: isSelected ? theme.primary + "20" : theme.backgroundSecondary },
        { borderColor: isSelected ? theme.primary : "transparent", borderWidth: 2 },
      ]}
      onPress={onPress}
    >
      <ThemedText
        type="body"
        style={{ color: isSelected ? theme.primary : theme.text, fontWeight: isSelected ? "600" : "400" }}
      >
        {label}
      </ThemedText>
      {isSelected ? <Feather name="check" size={20} color={theme.primary} /> : null}
    </Pressable>
  );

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
          <Pressable
            style={styles.avatarSection}
            onPress={() => {
              Haptics.selectionAsync();
              setEditFamilyName(settings.familyName);
              setEditMemberCount(String(settings.familyMemberCount));
              setActiveModal("family");
            }}
          >
            <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
              <Feather name="users" size={40} color="#FFFFFF" />
            </View>
            <ThemedText type="h3" style={styles.userName}>
              {settings.familyName}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {settings.familyMemberCount} household member
              {settings.familyMemberCount !== 1 ? "s" : ""} - Tap to edit
            </ThemedText>
          </Pressable>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
              <ThemedText type="h3" style={{ color: theme.success }}>
                ${totalIncome.toLocaleString()}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Income
              </ThemedText>
            </View>
            <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
              <ThemedText type="h3" style={{ color: theme.error }}>
                ${totalExpenses.toLocaleString()}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Expenses
              </ThemedText>
            </View>
          </View>

          <ThemedText type="h4" style={styles.sectionTitle}>
            Settings
          </ThemedText>

          <SettingsItem
            icon="bell"
            title="Notifications"
            subtitle={settings.notificationsEnabled ? "Enabled" : "Disabled"}
            onPress={handleToggleNotifications}
            showChevron={false}
            rightElement={
              <Switch
                value={settings.notificationsEnabled}
                onValueChange={handleToggleNotifications}
                trackColor={{ false: theme.backgroundTertiary, true: theme.primary + "80" }}
                thumbColor={settings.notificationsEnabled ? theme.primary : theme.textSecondary}
              />
            }
          />
          <SettingsItem
            icon="shield"
            title="Privacy"
            subtitle={privacyModeLabels[settings.privacyMode]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveModal("privacy");
            }}
          />
          <SettingsItem
            icon="map-pin"
            title="Location Accuracy"
            subtitle={locationAccuracyLabels[settings.locationAccuracy]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveModal("location");
            }}
          />
          <SettingsItem
            icon="dollar-sign"
            title="Currency"
            subtitle={currencyNames[settings.currency]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveModal("currency");
            }}
          />
          <SettingsItem
            icon="help-circle"
            title="Help & Support"
            subtitle="Get help with your account"
            onPress={async () => {
              Haptics.selectionAsync();
              const supportUrl = process.env.EXPO_PUBLIC_DOMAIN 
                ? `https://${process.env.EXPO_PUBLIC_DOMAIN}` 
                : "https://replit.com";
              await WebBrowser.openBrowserAsync(supportUrl);
            }}
          />

          <View style={styles.dangerSection}>
            <SettingsItem
              icon="trash-2"
              title="Clear All Data"
              onPress={handleClearData}
              showChevron={false}
              danger={true}
            />
          </View>
        </View>
      </KeyboardAwareScrollViewCompat>

      <Modal
        visible={activeModal === "privacy"}
        animationType="slide"
        transparent
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText type="h3" style={styles.modalTitle}>
              Privacy Settings
            </ThemedText>
            <ThemedText type="small" style={[styles.modalSubtitle, { color: theme.textSecondary }]}>
              Control who can see your activity
            </ThemedText>
            {renderOptionItem("Public", settings.privacyMode === "public", () =>
              handlePrivacyChange("public")
            )}
            {renderOptionItem("Family only", settings.privacyMode === "friends", () =>
              handlePrivacyChange("friends")
            )}
            {renderOptionItem("Private", settings.privacyMode === "private", () =>
              handlePrivacyChange("private")
            )}
            <Button
              variant="secondary"
              onPress={() => setActiveModal(null)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
          </View>
        </View>
      </Modal>

      <Modal
        visible={activeModal === "location"}
        animationType="slide"
        transparent
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText type="h3" style={styles.modalTitle}>
              Location Accuracy
            </ThemedText>
            <ThemedText type="small" style={[styles.modalSubtitle, { color: theme.textSecondary }]}>
              Higher accuracy uses more battery
            </ThemedText>
            {renderOptionItem("High precision", settings.locationAccuracy === "high", () =>
              handleLocationChange("high")
            )}
            {renderOptionItem("Balanced", settings.locationAccuracy === "medium", () =>
              handleLocationChange("medium")
            )}
            {renderOptionItem("Battery saver", settings.locationAccuracy === "low", () =>
              handleLocationChange("low")
            )}
            <Button
              variant="secondary"
              onPress={() => setActiveModal(null)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
          </View>
        </View>
      </Modal>

      <Modal
        visible={activeModal === "currency"}
        animationType="slide"
        transparent
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText type="h3" style={styles.modalTitle}>
              Currency
            </ThemedText>
            <ThemedText type="small" style={[styles.modalSubtitle, { color: theme.textSecondary }]}>
              Choose your preferred currency
            </ThemedText>
            {(["USD", "EUR", "GBP", "CAD", "AUD"] as const).map((curr) =>
              renderOptionItem(currencyNames[curr], settings.currency === curr, () =>
                handleCurrencyChange(curr)
              )
            )}
            <Button
              variant="secondary"
              onPress={() => setActiveModal(null)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
          </View>
        </View>
      </Modal>

      <Modal
        visible={activeModal === "family"}
        animationType="slide"
        transparent
        onRequestClose={() => setActiveModal(null)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior="padding"
          keyboardVerticalOffset={0}
        >
          <ScrollView
            contentContainerStyle={styles.modalScrollContent}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
            <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
              <ThemedText type="h3" style={styles.modalTitle}>
                Edit Account Info
              </ThemedText>
              <View style={styles.inputGroup}>
                <ThemedText type="small" style={[styles.inputLabel, { color: theme.textSecondary }]}>
                  Account Name
                </ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    { backgroundColor: theme.backgroundSecondary, color: theme.text },
                  ]}
                  value={editFamilyName}
                  onChangeText={setEditFamilyName}
                  placeholder="Account"
                  placeholderTextColor={theme.textSecondary}
                />
              </View>
              <View style={styles.inputGroup}>
                <ThemedText type="small" style={[styles.inputLabel, { color: theme.textSecondary }]}>
                  Household Size
                </ThemedText>
                <TextInput
                  style={[
                    styles.textInput,
                    { backgroundColor: theme.backgroundSecondary, color: theme.text },
                  ]}
                  value={editMemberCount}
                  onChangeText={setEditMemberCount}
                  placeholder="1"
                  placeholderTextColor={theme.textSecondary}
                  keyboardType="number-pad"
                />
              </View>
              <Button onPress={handleSaveFamilyInfo} style={styles.modalButton}>
                Save Changes
              </Button>
              <Button
                variant="secondary"
                onPress={() => setActiveModal(null)}
                style={styles.modalButton}
              >
                Cancel
              </Button>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalScrollContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: BorderRadius["3xl"],
    borderTopRightRadius: BorderRadius["3xl"],
    padding: Spacing.xl,
    paddingBottom: Spacing["4xl"],
  },
  modalTitle: {
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  modalSubtitle: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  modalButton: {
    marginTop: Spacing.md,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    marginBottom: Spacing.xs,
  },
  textInput: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    fontSize: 16,
  },
});
