import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Dimensions, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { DonutChart } from "@/components/DonutChart";
import { SegmentedControl } from "@/components/SegmentedControl";
import { CategoryItem } from "@/components/CategoryItem";
import { EmptyState } from "@/components/EmptyState";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useBudget } from "@/context/BudgetContext";
import { Spacing, BorderRadius } from "@/constants/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function StatsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<any>();
  const { theme, isDark } = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);

  const {
    transactions,
    getTotalExpenses,
    getTotalIncome,
    getExpensesByCategory,
    getIncomeByCategory,
    getCategoryStats,
  } = useBudget();

  const totalExpenses = getTotalExpenses();
  const totalIncome = getTotalIncome();
  const balance = totalIncome - totalExpenses;

  const expensesByCategory = getExpensesByCategory();
  const incomeByCategory = getIncomeByCategory();
  const chartData = selectedTab === 0 ? expensesByCategory : incomeByCategory;
  const categoryStats = getCategoryStats(selectedTab === 0 ? "expense" : "income");

  const handleTabChange = (index: number) => {
    Haptics.selectionAsync();
    setSelectedTab(index);
  };

  const handleAddTransaction = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("AddTransaction");
  };

  const hasData = transactions.length > 0;
  const hasCurrentTypeData = categoryStats.length > 0;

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
              {new Date().toLocaleDateString("en-US", { year: "numeric", month: "2-digit", day: "2-digit" })}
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

          {hasData && hasCurrentTypeData ? (
            <View style={styles.chartContainer}>
              <DonutChart
                data={chartData}
                size={180}
                strokeWidth={35}
                centerValue={`$${selectedTab === 0 ? totalExpenses.toLocaleString() : totalIncome.toLocaleString()}`}
                centerLabel={selectedTab === 0 ? "Expenses" : "Income"}
              />
            </View>
          ) : null}

          <View style={styles.segmentContainer}>
            <SegmentedControl
              segments={["Expense", "Income"]}
              selectedIndex={selectedTab}
              onIndexChange={handleTabChange}
            />
          </View>

          {!hasData ? (
            <EmptyState
              icon="pie-chart"
              title="No data to visualize"
              description="Add some transactions to see your spending breakdown and statistics."
              actionLabel="Add Transaction"
              onAction={handleAddTransaction}
            />
          ) : !hasCurrentTypeData ? (
            <EmptyState
              icon={selectedTab === 0 ? "shopping-cart" : "dollar-sign"}
              title={`No ${selectedTab === 0 ? "expenses" : "income"} yet`}
              description={`Add some ${selectedTab === 0 ? "expenses" : "income"} to see statistics.`}
              actionLabel="Add Transaction"
              onAction={handleAddTransaction}
            />
          ) : (
            <>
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
                    amount={stat.total}
                    percentage={stat.percentage}
                    onPress={() => Haptics.selectionAsync()}
                  />
                ) : null
              )}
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
