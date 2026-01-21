import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { AreaChart } from "@/components/AreaChart";
import { SegmentedControl } from "@/components/SegmentedControl";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { dailySpending, weeklySpending, monthlyData } from "@/data/budgetData";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - Spacing.lg * 2 - Spacing.lg * 2;

export default function TrendsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (index: number) => {
    Haptics.selectionAsync();
    setSelectedTab(index);
  };

  const monthlySpending = monthlyData.map((m) => ({
    label: m.month,
    value: m.expense,
  }));

  return (
    <GradientBackground colors={isDark ? ["#2A2C2E", "#1F2123"] : GradientPresets.peach}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            Spot spending
          </ThemedText>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            trends
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.segmentContainer}>
            <SegmentedControl
              segments={["Expense", "Income"]}
              selectedIndex={selectedTab}
              onIndexChange={handleTabChange}
            />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText type="h4">Daily</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Jan 10, 2025 - Jan 21, 2025
              </ThemedText>
            </View>
            <View style={styles.chartWrapper}>
              <AreaChart
                data={dailySpending}
                width={CHART_WIDTH}
                height={140}
                color={theme.primary}
                showDots={false}
              />
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText type="h4">Weekly</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                10 weeks ago - This Week
              </ThemedText>
            </View>
            <View style={styles.chartWrapper}>
              <AreaChart
                data={weeklySpending}
                width={CHART_WIDTH}
                height={140}
                color={theme.primary}
                showDots={false}
              />
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText type="h4">Monthly</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                July 2024 - January 2025
              </ThemedText>
            </View>
            <View style={styles.chartWrapper}>
              <AreaChart
                data={monthlySpending}
                width={CHART_WIDTH}
                height={140}
                color={theme.primary}
                showDots={true}
              />
            </View>
          </View>
        </View>
      </ScrollView>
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
  segmentContainer: {
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: Spacing.md,
  },
  chartWrapper: {
    backgroundColor: "transparent",
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
  },
});
