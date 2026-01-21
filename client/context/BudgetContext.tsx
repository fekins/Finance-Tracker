import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { categories, Category, Transaction } from "@/data/budgetData";

const TRANSACTIONS_KEY = "@family_tracker_transactions";

interface BudgetContextType {
  transactions: Transaction[];
  isLoading: boolean;
  categories: Category[];
  addTransaction: (transaction: Omit<Transaction, "id">) => Promise<Transaction>;
  deleteTransaction: (id: string) => Promise<void>;
  updateTransaction: (id: string, updates: Partial<Transaction>) => Promise<void>;
  clearAllTransactions: () => Promise<void>;
  getTotalExpenses: () => number;
  getTotalIncome: () => number;
  getExpensesByCategory: () => { label: string; value: number; color?: string }[];
  getIncomeByCategory: () => { label: string; value: number; color?: string }[];
  getCategoryStats: (type: "expense" | "income") => {
    category: Category | undefined;
    total: number;
    count: number;
    percentage: number;
  }[];
  getDailySpending: (days?: number) => { label: string; value: number }[];
  getMonthlyData: () => { month: string; income: number; expense: number }[];
  refresh: () => Promise<void>;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const stored = await AsyncStorage.getItem(TRANSACTIONS_KEY);
      if (stored) {
        setTransactions(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load transactions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveTransactions = async (newTransactions: Transaction[]) => {
    try {
      await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(newTransactions));
      setTransactions(newTransactions);
    } catch (error) {
      console.error("Failed to save transactions:", error);
    }
  };

  const addTransaction = useCallback(async (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    const updated = [newTransaction, ...transactions];
    await saveTransactions(updated);
    return newTransaction;
  }, [transactions]);

  const deleteTransaction = useCallback(async (id: string) => {
    const updated = transactions.filter((t) => t.id !== id);
    await saveTransactions(updated);
  }, [transactions]);

  const updateTransaction = useCallback(async (id: string, updates: Partial<Transaction>) => {
    const updated = transactions.map((t) =>
      t.id === id ? { ...t, ...updates } : t
    );
    await saveTransactions(updated);
  }, [transactions]);

  const clearAllTransactions = useCallback(async () => {
    await saveTransactions([]);
  }, []);

  const getTotalExpenses = useCallback(() => {
    return transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const getTotalIncome = useCallback(() => {
    return transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const getExpensesByCategory = useCallback(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const grouped: { [key: string]: number } = {};

    expenses.forEach((t) => {
      grouped[t.categoryId] = (grouped[t.categoryId] || 0) + t.amount;
    });

    return Object.entries(grouped).map(([categoryId, value]) => {
      const category = categories.find((c) => c.id === categoryId);
      return {
        label: category?.name || categoryId,
        value,
        color: category?.color,
      };
    });
  }, [transactions]);

  const getIncomeByCategory = useCallback(() => {
    const income = transactions.filter((t) => t.type === "income");
    const grouped: { [key: string]: number } = {};

    income.forEach((t) => {
      grouped[t.categoryId] = (grouped[t.categoryId] || 0) + t.amount;
    });

    return Object.entries(grouped).map(([categoryId, value]) => {
      const category = categories.find((c) => c.id === categoryId);
      return {
        label: category?.name || categoryId,
        value,
        color: category?.color,
      };
    });
  }, [transactions]);

  const getCategoryStats = useCallback((type: "expense" | "income") => {
    const filtered = transactions.filter((t) => t.type === type);
    const total = filtered.reduce((sum, t) => sum + t.amount, 0);
    const grouped: { [key: string]: { total: number; count: number } } = {};

    filtered.forEach((t) => {
      if (!grouped[t.categoryId]) {
        grouped[t.categoryId] = { total: 0, count: 0 };
      }
      grouped[t.categoryId].total += t.amount;
      grouped[t.categoryId].count += 1;
    });

    return Object.entries(grouped)
      .map(([categoryId, stats]) => {
        const category = categories.find((c) => c.id === categoryId);
        return {
          category,
          ...stats,
          percentage: total > 0 ? Math.round((stats.total / total) * 100) : 0,
        };
      })
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  const getDailySpending = useCallback((days: number = 14) => {
    const now = new Date();
    const result: { label: string; value: number }[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      
      const dayTotal = transactions
        .filter((t) => t.type === "expense" && t.date === dateStr)
        .reduce((sum, t) => sum + t.amount, 0);

      result.push({
        label: date.getDate().toString(),
        value: dayTotal,
      });
    }

    return result;
  }, [transactions]);

  const getMonthlyData = useCallback(() => {
    const months: { [key: string]: { income: number; expense: number } } = {};
    
    transactions.forEach((t) => {
      const monthKey = t.date.substring(0, 7);
      if (!months[monthKey]) {
        months[monthKey] = { income: 0, expense: 0 };
      }
      if (t.type === "income") {
        months[monthKey].income += t.amount;
      } else {
        months[monthKey].expense += t.amount;
      }
    });

    return Object.entries(months)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-7)
      .map(([month, data]) => {
        const date = new Date(month + "-01");
        return {
          month: date.toLocaleDateString("en-US", { month: "short" }),
          ...data,
        };
      });
  }, [transactions]);

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        isLoading,
        categories,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        clearAllTransactions,
        getTotalExpenses,
        getTotalIncome,
        getExpensesByCategory,
        getIncomeByCategory,
        getCategoryStats,
        getDailySpending,
        getMonthlyData,
        refresh: loadTransactions,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error("useBudget must be used within a BudgetProvider");
  }
  return context;
}
