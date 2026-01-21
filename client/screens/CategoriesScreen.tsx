import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { SegmentedControl } from "@/components/SegmentedControl";
import { CategoryItem } from "@/components/CategoryItem";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useBudget } from "@/context/BudgetContext";
import { Spacing, BorderRadius } from "@/constants/theme";

export default function CategoriesScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<any>();
  const { theme, isDark } = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const { categories, transactions } = useBudget();

  const handleTabChange = (index: number) => {
    Haptics.selectionAsync();
    setSelectedTab(index);
  };

  const handleAddTransaction = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("AddTransaction");
  };

  const transactionType = selectedTab === 0 ? "expense" : "income";

  const filteredCategories = categories
    .filter((c) => c.type === transactionType)
    .filter((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const getCategoryCount = (categoryId: string) => {
    return transactions.filter((t) => t.categoryId === categoryId).length;
  };

  const getCategoryTotal = (categoryId: string) => {
    return transactions
      .filter((t) => t.categoryId === categoryId)
      .reduce((sum, t) => sum + t.amount, 0);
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
            Organize with
          </ThemedText>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            categories
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View
            style={[
              styles.searchContainer,
              { backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <Feather name="search" size={18} color={theme.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Search categories"
              placeholderTextColor={theme.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Feather
                name="x"
                size={18}
                color={theme.textSecondary}
                onPress={() => setSearchQuery("")}
              />
            )}
          </View>

          <View style={styles.segmentContainer}>
            <SegmentedControl
              segments={["Expense", "Income"]}
              selectedIndex={selectedTab}
              onIndexChange={handleTabChange}
            />
          </View>

          {filteredCategories.map((category) => {
            const count = getCategoryCount(category.id);
            const total = getCategoryTotal(category.id);
            return (
              <CategoryItem
                key={category.id}
                icon={category.icon}
                iconColor={category.color}
                iconBackground={category.backgroundColor}
                name={category.name}
                count={count}
                amount={count > 0 ? total : undefined}
                onPress={() => Haptics.selectionAsync()}
              />
            );
          })}

          {filteredCategories.length === 0 && (
            <View style={styles.emptyState}>
              <Feather
                name="folder"
                size={48}
                color={theme.textSecondary}
              />
              <ThemedText
                type="body"
                style={[styles.emptyText, { color: theme.textSecondary }]}
              >
                No categories found
              </ThemedText>
            </View>
          )}

          <View style={[styles.tipCard, { backgroundColor: theme.primary + "15" }]}>
            <ThemedText type="body" style={{ color: theme.primary, fontWeight: "600" }}>
              About Categories
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>
              Categories help you organize and track where your money goes. Tap on a category to see all related transactions.
            </ThemedText>
          </View>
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    height: 44,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  segmentContainer: {
    marginBottom: Spacing.lg,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["4xl"],
  },
  emptyText: {
    marginTop: Spacing.lg,
  },
  tipCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.xl,
  },
});
