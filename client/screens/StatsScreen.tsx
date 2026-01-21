import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Dimensions, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { DonutChart } from "@/components/DonutChart";
import { SegmentedControl } from "@/components/SegmentedControl";
import { CategoryItem } from "@/components/CategoryItem";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import {
  sampleTransactions,
  categories,
  getExpensesByCategory,
  getTotalExpenses,
  getTotalIncome,
  getCategoryById,
} from "@/data/budgetData";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function StatsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);

  const totalExpenses = getTotalExpenses(sampleTransactions);
  const totalIncome = getTotalIncome(sampleTransactions);
  const balance = totalIncome - totalExpenses;
  const expensesByCategory = getExpensesByCategory(sampleTransactions);

  const filteredTransactions = sampleTransactions.filter(
    (t) => t.type === (selectedTab === 0 ? "expense" : "income")
  );

  const groupedByCategory = filteredTransactions.reduce((acc, t) => {
    if (!acc[t.categoryId]) {
      acc[t.categoryId] = { total: 0, count: 0 };
    }
    acc[t.categoryId].total += t.amount;
    acc[t.categoryId].count += 1;
    return acc;
  }, {} as { [key: string]: { total: number; count: number } });

  const categoryStats = Object.entries(groupedByCategory)
    .map(([categoryId, stats]) => {
      const category = getCategoryById(categoryId);
      const total = selectedTab === 0 ? totalExpenses : totalIncome;
      return {
        category,
        ...stats,
        percentage: Math.round((stats.total / total) * 100),
      };
    })
    .sort((a, b) => b.total - a.total);

  const handleTabChange = (index: number) => {
    Haptics.selectionAsync();
    setSelectedTab(index);
  };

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
            Visualize
          </ThemedText>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            your money
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.dateRow}>
            <ThemedText type="body" style={{ color: theme.primary }}>
              - 2025/01/21
            </ThemedText>
          </View>

          <View style={[styles.balanceCard, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText type="h1" style={styles.balanceAmount}>
              ${balance.toLocaleString()}
            </ThemedText>
            <View style={styles.balanceDetails}>
              <View style={styles.balanceItem}>
                <Feather name="minus-circle" size={14} color={theme.error} />
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  -${totalExpenses.toLocaleString()}
                </ThemedText>
              </View>
              <View style={styles.balanceItem}>
                <Feather name="plus-circle" size={14} color={theme.success} />
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  ${totalIncome.toLocaleString()}
                </ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.chartContainer}>
            <DonutChart
              data={expensesByCategory}
              size={180}
              strokeWidth={35}
            />
          </View>

          <View style={styles.segmentContainer}>
            <SegmentedControl
              segments={["Expense", "Income"]}
              selectedIndex={selectedTab}
              onIndexChange={handleTabChange}
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.showAllButton,
              { backgroundColor: theme.backgroundSecondary },
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => Haptics.selectionAsync()}
          >
            <ThemedText type="body">Show All</ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>

          {categoryStats.map((stat) =>
            stat.category ? (
              <CategoryItem
                key={stat.category.id}
                icon={stat.category.icon}
                iconColor={stat.category.color}
                iconBackground={stat.category.backgroundColor}
                name={stat.category.name}
                amount={-stat.total}
                percentage={stat.percentage}
                onPress={() => Haptics.selectionAsync()}
              />
            ) : null
          )}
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
  dateRow: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  balanceCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  balanceDetails: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  balanceItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  chartContainer: {
    alignItems: "center",
    marginVertical: Spacing.xl,
  },
  segmentContainer: {
    marginBottom: Spacing.lg,
  },
  showAllButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
});
