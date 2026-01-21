import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Dimensions, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { LineChart } from "@/components/LineChart";
import { PieChart } from "@/components/PieChart";
import { CategoryLegend } from "@/components/CategoryLegend";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { monthlyData, getExpensesByCategory, sampleTransactions } from "@/data/budgetData";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - Spacing.lg * 2 - Spacing.xl * 2;

export default function CashFlowScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const [selectedView, setSelectedView] = useState<"chart" | "pie">("chart");

  const incomeData = monthlyData.map((m) => ({
    label: m.month,
    value: m.income,
  }));

  const expenseData = monthlyData.map((m) => ({
    label: m.month,
    value: m.expense,
  }));

  const expensesByCategory = getExpensesByCategory(sampleTransactions);

  const handleViewToggle = () => {
    Haptics.selectionAsync();
    setSelectedView((prev) => (prev === "chart" ? "pie" : "chart"));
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
            Cash Flow
          </ThemedText>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            Overview
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.toggleRow}>
            <Pressable
              style={[
                styles.toggleButton,
                { backgroundColor: selectedView === "chart" ? theme.primary : theme.backgroundSecondary },
              ]}
              onPress={() => { Haptics.selectionAsync(); setSelectedView("chart"); }}
            >
              <Feather
                name="bar-chart-2"
                size={20}
                color={selectedView === "chart" ? "#FFFFFF" : theme.textSecondary}
              />
            </Pressable>
            <Pressable
              style={[
                styles.toggleButton,
                { backgroundColor: selectedView === "pie" ? theme.primary : theme.backgroundSecondary },
              ]}
              onPress={() => { Haptics.selectionAsync(); setSelectedView("pie"); }}
            >
              <Feather
                name="pie-chart"
                size={20}
                color={selectedView === "pie" ? "#FFFFFF" : theme.textSecondary}
              />
            </Pressable>
          </View>

          {selectedView === "chart" ? (
            <View style={styles.chartSection}>
              <View style={styles.legendRow}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: "#66BB6A" }]} />
                  <ThemedText type="small">Income</ThemedText>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: "#E53935" }]} />
                  <ThemedText type="small">Expense</ThemedText>
                </View>
              </View>

              <View style={styles.summaryRow}>
                <View style={[styles.summaryCard, { backgroundColor: "#E8F5E9" }]}>
                  <ThemedText type="small" style={{ color: "#2E7D32" }}>
                    Income
                  </ThemedText>
                  <ThemedText type="h3" style={{ color: "#2E7D32" }}>
                    $3,500
                  </ThemedText>
                </View>
                <View style={[styles.summaryCard, { backgroundColor: "#FFEBEE" }]}>
                  <ThemedText type="small" style={{ color: "#C62828" }}>
                    Expense
                  </ThemedText>
                  <ThemedText type="h3" style={{ color: "#C62828" }}>
                    $1,203
                  </ThemedText>
                </View>
              </View>

              <View style={styles.chartWrapper}>
                <LineChart
                  data={incomeData}
                  data2={expenseData}
                  width={CHART_WIDTH}
                  height={220}
                  color="#66BB6A"
                  color2="#E53935"
                  showDots={true}
                  showLabels={true}
                  showGrid={true}
                  filled={true}
                />
              </View>

              <View style={styles.monthSelector}>
                <Feather name="chevron-left" size={24} color={theme.textSecondary} />
                <ThemedText type="body" style={{ fontWeight: "600" }}>
                  January 2025
                </ThemedText>
                <Feather name="chevron-right" size={24} color={theme.textSecondary} />
              </View>
            </View>
          ) : (
            <View style={styles.pieSection}>
              <View style={styles.pieContainer}>
                <PieChart
                  data={expensesByCategory}
                  size={220}
                  showPercentages={true}
                />
              </View>

              <View style={styles.legendContainer}>
                <CategoryLegend
                  data={expensesByCategory}
                  showValues={true}
                  showPercentages={true}
                  horizontal={true}
                />
              </View>
            </View>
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing["3xl"],
  },
  toggleRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  toggleButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  chartSection: {
    flex: 1,
  },
  legendRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  summaryRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  summaryCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
  },
  chartWrapper: {
    marginVertical: Spacing.lg,
    alignItems: "center",
  },
  monthSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.lg,
  },
  pieSection: {
    flex: 1,
  },
  pieContainer: {
    alignItems: "center",
    marginVertical: Spacing.xl,
  },
  legendContainer: {
    marginTop: Spacing.lg,
  },
});
