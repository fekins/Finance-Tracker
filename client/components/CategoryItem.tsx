import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface CategoryItemProps {
  icon: keyof typeof Feather.glyphMap;
  iconColor: string;
  iconBackground: string;
  name: string;
  count?: number;
  amount?: number;
  percentage?: number;
  onPress?: () => void;
}

export function CategoryItem({
  icon,
  iconColor,
  iconBackground,
  name,
  count,
  amount,
  percentage,
  onPress,
}: CategoryItemProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        pressed && { opacity: 0.7 },
      ]}
      onPress={onPress}
    >
      <View style={[styles.iconContainer, { backgroundColor: iconBackground }]}>
        <Feather name={icon} size={20} color={iconColor} />
      </View>
      <View style={styles.content}>
        <ThemedText type="body" style={styles.name}>
          {name}
        </ThemedText>
        {amount !== undefined && (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            ${Math.abs(amount).toLocaleString()}
          </ThemedText>
        )}
      </View>
      <View style={styles.rightContent}>
        {percentage !== undefined && (
          <ThemedText type="body" style={styles.percentage}>
            {percentage}%
          </ThemedText>
        )}
        {count !== undefined && (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {count}
          </ThemedText>
        )}
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  name: {
    fontWeight: "500",
  },
  rightContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  percentage: {
    fontWeight: "600",
  },
});
