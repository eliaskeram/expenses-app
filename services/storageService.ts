import {Transaction, TransactionType } from '../types';

const STORAGE_KEY = 'spendwise_transactions';
const CATEGORY_STORAGE_KEY = 'spendwise_categories';

const getRelativeDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: getRelativeDate(0),
    amount: 12.50,
    category: 'Food',
    description: 'Lunch at Sandwich Bar',
    type: TransactionType.EXPENSE
  },
  {
    id: '2',
    date: getRelativeDate(0),
    amount: 45.00,
    category: 'Transport',
    description: 'Weekly Metro Pass',
    type: TransactionType.EXPENSE
  },
  {
    id: '3',
    date: getRelativeDate(2),
    amount: 3200.00,
    category: 'Salary',
    description: 'Monthly Salary',
    type: TransactionType.INCOME
  },
  {
    id: '4',
    date: getRelativeDate(3),
    amount: 85.20,
    category: 'Food',
    description: 'Grocery Shopping',
    type: TransactionType.EXPENSE
  },
  {
    id: '5',
    date: getRelativeDate(4),
    amount: 120.00,
    category: 'Utilities',
    description: 'Electricity Bill',
    type: TransactionType.EXPENSE
  },
  {
    id: '6',
    date: getRelativeDate(5),
    amount: 15.99,
    category: 'Entertainment',
    description: 'Streaming Service',
    type: TransactionType.EXPENSE
  },
  {
    id: '7',
    date: getRelativeDate(6),
    amount: 950.00,
    category: 'Housing',
    description: 'Rent Payment',
    type: TransactionType.EXPENSE
  },
  {
    id: '8',
    date: getRelativeDate(8),
    amount: 65.00,
    category: 'Shopping',
    description: 'New Headphones',
    type: TransactionType.EXPENSE
  },
  {
    id: '9',
    date: getRelativeDate(10),
    amount: 250.00,
    category: 'Health',
    description: 'Gym Membership (Annual)',
    type: TransactionType.EXPENSE
  },
  {
    id: '10',
    date: getRelativeDate(12),
    amount: 500.00,
    category: 'Salary',
    description: 'Freelance Project',
    type: TransactionType.INCOME
  },
  {
    id: '11',
    date: getRelativeDate(1),
    amount: 34.50,
    category: 'Food',
    description: 'Dinner with friends',
    type: TransactionType.EXPENSE
  }
];

export const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Return mock data if stored data is an empty array (user cleared data or first load)
      if (Array.isArray(parsed) && parsed.length === 0) {
        return MOCK_TRANSACTIONS;
      }
      return parsed;
    }
    return MOCK_TRANSACTIONS;
  } catch (e) {
    console.error("Failed to load transactions", e);
    return MOCK_TRANSACTIONS;
  }
};

export const saveTransactions = (transactions: Transaction[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (e) {
    console.error("Failed to save transactions", e);
  }
};

export const loadCategories = (): string[] => {
  try {
    const stored = localStorage.getItem(CATEGORY_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load categories", e);
    return [];
  }
};

export const saveCategories = (categories: string[]) => {
  try {
    localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(categories));
  } catch (e) {
    console.error("Failed to save categories", e);
  }
};