import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { GradientBackground, GradientPresets } from "@/components/GradientBackground";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useBudget } from "@/context/BudgetContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { categories, Category } from "@/data/budgetData";

export default function AddTransactionScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation();
  const { theme, isDark } = useTheme();
  const { addTransaction } = useBudget();

  const [type, setType] = useState<0 | 1>(0);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const transactionType = type === 0 ? "expense" : "income";
  const filteredCategories = categories.filter((c) => c.type === transactionType);

  const handleTypeChange = (index: number) => {
    Haptics.selectionAsync();
    setType(index as 0 | 1);
    setSelectedCategory(null);
  };

  const handleCategorySelect = (categoryId: string) => {
    Haptics.selectionAsync();
    setSelectedCategory(categoryId);
  };

  const handleSubmit = async () => {
    if (!amount || !selectedCategory || isSubmitting) return;

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;

    setIsSubmitting(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    try {
      await addTransaction({
        categoryId: selectedCategory,
        amount: numAmount,
        description: description || filteredCategories.find((c) => c.id === selectedCategory)?.name || "Transaction",
        date: new Date().toISOString().split("T")[0],
        type: transactionType,
      });
      navigation.goBack();
    } catch (error) {
      console.error("Failed to add transaction:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isValid = amount && parseFloat(amount) > 0 && selectedCategory;

  return (
    <GradientBackground colors={isDark ? ["#2A2C2E", "#1F2123"] : GradientPresets.peach}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            Add
          </ThemedText>
          <ThemedText type="h1" style={styles.heroTitle} darkColor="#FFFFFF" lightColor="#FFFFFF">
            Transaction
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.segmentContainer}>
            <SegmentedControl
              segments={["Expense", "Income"]}
              selectedIndex={type}
              onIndexChange={handleTypeChange}
            />
          </View>

          <ThemedText type="h4" style={styles.sectionTitle}>Amount</ThemedText>
          <View style={[styles.amountContainer, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText type="h2" style={{ color: theme.textSecondary }}>$</ThemedText>
            <TextInput
              style={[styles.amountInput, { color: theme.text }]}
              placeholder="0.00"
              placeholderTextColor={theme.textSecondary}
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
              autoFocus
            />
          </View>

          <ThemedText type="h4" style={styles.sectionTitle}>Description (Optional)</ThemedText>
          <TextInput
            style={[
              styles.descriptionInput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
            placeholder="What was this for?"
            placeholderTextColor={theme.textSecondary}
            value={description}
            onChangeText={setDescription}
            maxLength={100}
          />

          <ThemedText type="h4" style={styles.sectionTitle}>Category</ThemedText>
          <View style={styles.categoriesGrid}>
            {filteredCategories.map((category) => (
              <Pressable
                key={category.id}
                style={({ pressed }) => [
                  styles.categoryItem,
                  { backgroundColor: theme.backgroundSecondary },
                  selectedCategory === category.id && {
                    backgroundColor: category.color + "30",
                    borderColor: category.color,
                    borderWidth: 2,
                  },
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => handleCategorySelect(category.id)}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: category.backgroundColor },
                  ]}
                >
                  <Feather name={category.icon} size={20} color={category.color} />
                </View>
                <ThemedText type="small" numberOfLines={1} style={styles.categoryName}>
                  {category.name}
                </ThemedText>
              </Pressable>
            ))}
          </View>

          <View style={styles.submitContainer}>
            <Button
              onPress={handleSubmit}
              disabled={!isValid || isSubmitting}
              style={[styles.submitButton, { backgroundColor: theme.primary }]}
            >
              {isSubmitting ? "Adding..." : "Add Transaction"}
            </Button>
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
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: "700",
    marginLeft: Spacing.sm,
  },
  descriptionInput: {
    height: 48,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    fontSize: 16,
    marginBottom: Spacing.xl,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  categoryItem: {
    width: "31%",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  categoryName: {
    textAlign: "center",
    fontWeight: "500",
  },
  submitContainer: {
    marginTop: Spacing.lg,
  },
  submitButton: {
    height: 56,
  },
});
