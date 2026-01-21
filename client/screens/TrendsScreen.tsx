import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { AreaChart } from "@/components/AreaChart";
import { SegmentedControl } from "@/components/SegmentedControl";
import { EmptyState } from "@/components/EmptyState";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useBudget } from "@/context/BudgetContext";
import { Spacing, BorderRadius } from "@/constants/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - Spacing.lg * 2 - Spacing.lg * 2;

export default function TrendsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<any>();
  const { theme, isDark } = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);

  const { transactions, getDailySpending, getMonthlyData } = useBudget();

  const handleTabChange = (index: number) => {
    Haptics.selectionAsync();
    setSelectedTab(index);
  };

  const handleAddTransaction = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("AddTransaction");
  };

  const dailySpending = getDailySpending(14);
  const monthlyData = getMonthlyData();

  const monthlySpending = monthlyData.map((m) => ({
    label: m.month,
    value: selectedTab === 0 ? m.expense : m.income,
  }));

  const hasData = transactions.length > 0;
  const hasDailyData = dailySpending.some((d) => d.value > 0);
  const hasMonthlyData = monthlyData.length > 0;

  const now = new Date();
  const twoWeeksAgo = new Date(now);
  twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 13);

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

          {!hasData ? (
            <EmptyState
              icon="trending-up"
              title="No trends to show"
              description="Start adding transactions to see your spending trends over time."
              actionLabel="Add Transaction"
              onAction={handleAddTransaction}
            />
          ) : (
            <>
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <ThemedText type="h4">Daily</ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    {twoWeeksAgo.toLocaleDateString("en-US", { month: "short", day: "numeric" })} -{" "}
                    {now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </ThemedText>
                </View>
                {hasDailyData ? (
                  <View style={styles.chartWrapper}>
                    <AreaChart
                      data={dailySpending}
                      width={CHART_WIDTH}
                      height={140}
                      color={theme.primary}
                      showDots={false}
                    />
                  </View>
                ) : (
                  <View style={[styles.noDataCard, { backgroundColor: theme.backgroundSecondary }]}>
                    <ThemedText type="small" style={{ color: theme.textSecondary }}>
                      No daily data available for {selectedTab === 0 ? "expenses" : "income"}
                    </ThemedText>
                  </View>
                )}
              </View>

              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <ThemedText type="h4">Monthly</ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    Last {monthlyData.length} months
                  </ThemedText>
                </View>
                {hasMonthlyData ? (
                  <View style={styles.chartWrapper}>
                    <AreaChart
                      data={monthlySpending}
                      width={CHART_WIDTH}
                      height={140}
                      color={theme.primary}
                      showDots={true}
                    />
                  </View>
                ) : (
                  <View style={[styles.noDataCard, { backgroundColor: theme.backgroundSecondary }]}>
                    <ThemedText type="small" style={{ color: theme.textSecondary }}>
                      No monthly data available yet
                    </ThemedText>
                  </View>
                )}
              </View>

              <View style={[styles.tipCard, { backgroundColor: theme.primary + "15" }]}>
                <ThemedText type="body" style={{ color: theme.primary, fontWeight: "600" }}>
                  Tip
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>
                  Add more transactions to see detailed spending patterns and trends over time.
                </ThemedText>
              </View>
            </>
          )}
        </View>
      </ScrollView>
      <FloatingActionButton onPress={handleAddTransaction} />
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
  noDataCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
  },
  tipCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.lg,
  },
});
