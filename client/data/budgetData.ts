import { Feather } from "@expo/vector-icons";

export interface Category {
  id: string;
  name: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  backgroundColor: string;
  type: "expense" | "income";
}

export interface Transaction {
  id: string;
  categoryId: string;
  amount: number;
  description: string;
  date: string;
  type: "expense" | "income";
}

export const categories: Category[] = [
  { id: "rent", name: "Rent", icon: "home", color: "#FF9800", backgroundColor: "#FFF3E0", type: "expense" },
  { id: "shopping", name: "Shopping", icon: "shopping-bag", color: "#E53935", backgroundColor: "#FFEBEE", type: "expense" },
  { id: "groceries", name: "Groceries", icon: "shopping-cart", color: "#42A5F5", backgroundColor: "#E3F2FD", type: "expense" },
  { id: "food", name: "Food & Drink", icon: "coffee", color: "#AB47BC", backgroundColor: "#F3E5F5", type: "expense" },
  { id: "transport", name: "Transport", icon: "truck", color: "#26A69A", backgroundColor: "#E0F2F1", type: "expense" },
  { id: "internet", name: "Internet", icon: "wifi", color: "#7CB342", backgroundColor: "#F1F8E9", type: "expense" },
  { id: "entertainment", name: "Entertainment", icon: "film", color: "#FF7043", backgroundColor: "#FBE9E7", type: "expense" },
  { id: "kids", name: "Kids", icon: "smile", color: "#FFEE58", backgroundColor: "#FFFDE7", type: "expense" },
  { id: "clothes", name: "Clothes", icon: "tag", color: "#FF7043", backgroundColor: "#FBE9E7", type: "expense" },
  { id: "gifts", name: "Gifts", icon: "gift", color: "#FFEB3B", backgroundColor: "#FFFDE7", type: "expense" },
  { id: "sports", name: "Sports", icon: "activity", color: "#2196F3", backgroundColor: "#E3F2FD", type: "expense" },
  { id: "fuel", name: "Fuel", icon: "droplet", color: "#5C6BC0", backgroundColor: "#E8EAF6", type: "expense" },
  { id: "salary", name: "Salary", icon: "dollar-sign", color: "#4CAF50", backgroundColor: "#E8F5E9", type: "income" },
  { id: "freelance", name: "Freelance", icon: "briefcase", color: "#66BB6A", backgroundColor: "#E8F5E9", type: "income" },
  { id: "investments", name: "Investments", icon: "trending-up", color: "#26A69A", backgroundColor: "#E0F2F1", type: "income" },
];

export const sampleTransactions: Transaction[] = [
  { id: "1", categoryId: "rent", amount: 800, description: "Monthly rent", date: "2025-01-15", type: "expense" },
  { id: "2", categoryId: "shopping", amount: 58, description: "New clothes", date: "2025-01-14", type: "expense" },
  { id: "3", categoryId: "groceries", amount: 120, description: "Weekly groceries", date: "2025-01-13", type: "expense" },
  { id: "4", categoryId: "food", amount: 45, description: "Restaurant", date: "2025-01-12", type: "expense" },
  { id: "5", categoryId: "transport", amount: 30, description: "Gas", date: "2025-01-11", type: "expense" },
  { id: "6", categoryId: "internet", amount: 50, description: "Internet bill", date: "2025-01-10", type: "expense" },
  { id: "7", categoryId: "entertainment", amount: 25, description: "Movie tickets", date: "2025-01-09", type: "expense" },
  { id: "8", categoryId: "kids", amount: 75, description: "School supplies", date: "2025-01-08", type: "expense" },
  { id: "9", categoryId: "salary", amount: 3000, description: "January salary", date: "2025-01-01", type: "income" },
  { id: "10", categoryId: "freelance", amount: 500, description: "Side project", date: "2025-01-05", type: "income" },
];

export const monthlyData = [
  { month: "Jul", income: 2800, expense: 1850 },
  { month: "Aug", income: 3200, expense: 2100 },
  { month: "Sep", income: 2900, expense: 1950 },
  { month: "Oct", income: 3100, expense: 2200 },
  { month: "Nov", income: 3400, expense: 2050 },
  { month: "Dec", income: 3500, expense: 1800 },
  { month: "Jan", income: 3500, expense: 1203 },
];

export const dailySpending = [
  { label: "10", value: 45 },
  { label: "11", value: 120 },
  { label: "12", value: 30 },
  { label: "13", value: 85 },
  { label: "14", value: 200 },
  { label: "15", value: 65 },
  { label: "16", value: 45 },
  { label: "17", value: 90 },
  { label: "18", value: 120 },
  { label: "19", value: 55 },
  { label: "20", value: 180 },
  { label: "21", value: 75 },
];

export const weeklySpending = [
  { label: "W1", value: 450 },
  { label: "W2", value: 380 },
  { label: "W3", value: 520 },
  { label: "W4", value: 290 },
  { label: "W5", value: 410 },
  { label: "W6", value: 350 },
  { label: "W7", value: 480 },
  { label: "W8", value: 320 },
  { label: "W9", value: 390 },
  { label: "W10", value: 430 },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getExpensesByCategory(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const grouped: { [key: string]: number } = {};

  expenses.forEach((t) => {
    grouped[t.categoryId] = (grouped[t.categoryId] || 0) + t.amount;
  });

  return Object.entries(grouped).map(([categoryId, value]) => {
    const category = getCategoryById(categoryId);
    return {
      label: category?.name || categoryId,
      value,
      color: category?.color,
    };
  });
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}
