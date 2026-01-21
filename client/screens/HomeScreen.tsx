import React from "react";
import { View, StyleSheet, ScrollView, Pressable, Alert, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useNavigation } from "@react-navigation/native";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { EmptyState } from "@/components/EmptyState";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useBudget } from "@/context/BudgetContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { categories } from "@/data/budgetData";

import appIcon from "../../assets/images/icon.png";

interface QuickActionCardProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  color: string;
  onPress: () => void;
}

function QuickActionCard({ icon, title, description, color, onPress }: QuickActionCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.quickActionCard,
        { backgroundColor: theme.backgroundDefault },
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
      ]}
      onPress={onPress}
    >
      <View style={[styles.iconCircle, { backgroundColor: color + "20" }]}>
        <Feather name={icon} size={24} color={color} />
      </View>
      <ThemedText type="body" style={styles.actionTitle}>{title}</ThemedText>
      <ThemedText type="small" style={{ color: theme.textSecondary }}>{description}</ThemedText>
    </Pressable>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<any>();
  const { transactions, getTotalExpenses, getTotalIncome, deleteTransaction } = useBudget();

  const totalExpenses = getTotalExpenses();
  const totalIncome = getTotalIncome();
  const balance = totalIncome - totalExpenses;

  const handleQuickAction = (action: string) => {
    Haptics.selectionAsync();
    if (action === "stats") {
      navigation.navigate("StatsTab");
    } else if (action === "trends") {
      navigation.navigate("TrendsTab");
    } else if (action === "categories") {
      navigation.navigate("CategoriesTab");
    } else if (action === "add") {
      navigation.navigate("AddTransaction");
    }
  };

  const handleAddTransaction = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("AddTransaction");
  };

  const handleDeleteTransaction = (id: string, description: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert(
      "Delete Transaction",
      `Are you sure you want to delete "${description}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteTransaction(id);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ]
    );
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId);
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
          <View style={styles.headerRow}>
            <Image source={appIcon} style={styles.appIcon} />
            <View>
              <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
                Finance
              </ThemedText>
              <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
                Tracker
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={[styles.balanceCard, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Current Balance
            </ThemedText>
            <ThemedText type="h1" style={styles.balanceAmount}>
              ${balance.toLocaleString()}
            </ThemedText>
            <View style={styles.balanceDetails}>
              <View style={styles.balanceItem}>
                <View style={[styles.indicatorDot, { backgroundColor: theme.success }]} />
                <ThemedText type="small">Income: ${totalIncome.toLocaleString()}</ThemedText>
              </View>
              <View style={styles.balanceItem}>
                <View style={[styles.indicatorDot, { backgroundColor: theme.error }]} />
                <ThemedText type="small">Expenses: ${totalExpenses.toLocaleString()}</ThemedText>
              </View>
            </View>
          </View>

          <ThemedText type="h3" style={styles.sectionTitle}>Quick Actions</ThemedText>

          <View style={styles.quickActionsGrid}>
            <QuickActionCard
              icon="pie-chart"
              title="View Stats"
              description="See where your money goes"
              color={theme.primary}
              onPress={() => handleQuickAction("stats")}
            />
            <QuickActionCard
              icon="trending-up"
              title="Trends"
              description="Spot spending patterns"
              color="#42A5F5"
              onPress={() => handleQuickAction("trends")}
            />
            <QuickActionCard
              icon="grid"
              title="Categories"
              description="Organize expenses"
              color="#66BB6A"
              onPress={() => handleQuickAction("categories")}
            />
            <QuickActionCard
              icon="plus-circle"
              title="Add Entry"
              description="Log new transaction"
              color="#AB47BC"
              onPress={() => handleQuickAction("add")}
            />
          </View>

          <ThemedText type="h3" style={styles.sectionTitle}>Recent Transactions</ThemedText>

          {transactions.length === 0 ? (
            <EmptyState
              icon="credit-card"
              title="No transactions yet"
              description="Start tracking your family's income and expenses by adding your first transaction."
              actionLabel="Add Transaction"
              onAction={handleAddTransaction}
            />
          ) : (
            transactions.slice(0, 10).map((transaction) => {
              const category = getCategoryInfo(transaction.categoryId);
              return (
                <Pressable
                  key={transaction.id}
                  style={({ pressed }) => [
                    styles.transactionItem,
                    { backgroundColor: theme.backgroundSecondary },
                    pressed && { opacity: 0.7 },
                  ]}
                  onPress={() => Haptics.selectionAsync()}
                  onLongPress={() => handleDeleteTransaction(transaction.id, transaction.description)}
                >
                  <View style={[styles.transactionIcon, { backgroundColor: category?.backgroundColor || theme.backgroundTertiary }]}>
                    <Feather
                      name={category?.icon || "circle"}
                      size={18}
                      color={category?.color || theme.textSecondary}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <ThemedText type="body" style={{ fontWeight: "500" }}>
                      {transaction.description}
                    </ThemedText>
                    <ThemedText type="small" style={{ color: theme.textSecondary }}>
                      {transaction.date} - {category?.name || "Uncategorized"}
                    </ThemedText>
                  </View>
                  <ThemedText
                    type="body"
                    style={{
                      fontWeight: "600",
                      color: transaction.type === "income" ? theme.success : theme.error,
                    }}
                  >
                    {transaction.type === "income" ? "+" : "-"}${transaction.amount.toLocaleString()}
                  </ThemedText>
                </Pressable>
              );
            })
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
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  appIcon: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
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
  balanceCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: "700",
    marginVertical: Spacing.sm,
  },
  balanceDetails: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginTop: Spacing.sm,
  },
  balanceItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
    marginTop: Spacing.lg,
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  quickActionCard: {
    width: "47%",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xs,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  actionTitle: {
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  transactionInfo: {
    flex: 1,
  },
});
