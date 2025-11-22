import React from 'react';
import { Transaction, TransactionType } from '../types';
import { Tag } from 'lucide-react';

interface CategoryListProps {
  categories: string[];
  transactions: Transaction[];
}

const CategoryList: React.FC<CategoryListProps> = ({ categories, transactions }) => {
  // Combine default categories with any custom ones found in transactions
  const allCategories = Array.from(new Set([
    ...categories,
    ...transactions.map(t => t.category)
  ])).sort();

  const stats = allCategories.map(cat => {
    const catTrans = transactions.filter(t => t.category === cat);
    const count = catTrans.length;
    
    // Net total (Income - Expense)
    const total = catTrans.reduce((sum, t) => t.type === TransactionType.EXPENSE ? sum - t.amount : sum + t.amount, 0);

    // Average Spending Logic (Only Outcome transactions)
    const expenseTrans = catTrans.filter(t => t.type === TransactionType.EXPENSE);
    const totalExpense = expenseTrans.reduce((sum, t) => sum + t.amount, 0);
    const avgSpending = expenseTrans.length > 0 ? totalExpense / expenseTrans.length : 0;

    return { name: cat, count, total, avgSpending };
  });

  return (
    <div className="bg-surface rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in h-full flex flex-col max-h-[calc(100vh-2rem)]">
       <div className="p-6 border-b border-slate-100 bg-white shrink-0">
        <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
            <Tag className="w-5 h-5 text-primary" />
            Categories
        </h2>
        <p className="text-sm text-slate-500 mt-1">Manage and view your spending categories</p>
      </div>
      
      <div className="p-6 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {stats.map((stat) => (
                <div key={stat.name} className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:shadow-md transition-all hover:border-primary/30 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Tag size={60} />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-3">
                            <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xl font-bold text-slate-700 group-hover:text-primary group-hover:border-primary transition-colors shadow-sm">
                                {stat.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-xs font-medium text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-100 shadow-sm">
                                {stat.count} items
                            </span>
                        </div>
                        <h3 className="font-semibold text-slate-900 text-lg mb-3 truncate" title={stat.name}>{stat.name}</h3>
                        
                        <div className="space-y-2">
                            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                                <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Net:</span>
                                <p className={`text-sm font-bold ${stat.total > 0 ? 'text-emerald-600' : stat.total < 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                                    {stat.total > 0 ? '+' : ''}€{Math.abs(stat.total).toFixed(2)}
                                </p>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-400 uppercase font-medium tracking-wider">Avg. Outcome:</span>
                                <p className="text-sm font-semibold text-slate-600">
                                    €{stat.avgSpending.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            {stats.length === 0 && (
                <div className="col-span-full text-center text-slate-400 py-12">
                    No categories found.
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default CategoryList;