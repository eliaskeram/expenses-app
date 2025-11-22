import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { Tag, Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';

interface CategoriesPageProps {
  categories: string[];
  transactions: Transaction[];
  onAddCategory: (category: string) => void;
  onDeleteCategory: (category: string) => void;
}

const CATEGORY_COLORS = [
  'bg-indigo-100 text-indigo-600 border-indigo-200',
  'bg-pink-100 text-pink-600 border-pink-200',
  'bg-emerald-100 text-emerald-600 border-emerald-200',
  'bg-amber-100 text-amber-600 border-amber-200',
  'bg-violet-100 text-violet-600 border-violet-200',
  'bg-cyan-100 text-cyan-600 border-cyan-200',
  'bg-rose-100 text-rose-600 border-rose-200',
  'bg-fuchsia-100 text-fuchsia-600 border-fuchsia-200'
];

const getCategoryStyle = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CATEGORY_COLORS[Math.abs(hash) % CATEGORY_COLORS.length];
};

const CategoriesPage: React.FC<CategoriesPageProps> = ({ categories, transactions, onAddCategory, onDeleteCategory }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const allCategories = Array.from(new Set([
    ...categories,
    ...transactions.map(t => t.category)
  ])).sort();

  const stats = allCategories.map(cat => {
    const catTrans = transactions.filter(t => t.category === cat);
    const count = catTrans.length;
    
    const incomeTrans = catTrans.filter(t => t.type === TransactionType.INCOME);
    const expenseTrans = catTrans.filter(t => t.type === TransactionType.EXPENSE);

    const totalIncome = incomeTrans.reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = expenseTrans.reduce((sum, t) => sum + t.amount, 0);
    
    const avgSpending = expenseTrans.length > 0 ? totalExpense / expenseTrans.length : 0;

    return { name: cat, count, totalIncome, totalExpense, avgSpending };
  });

  const handleSubmitNewCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      onAddCategory(newCategoryName.trim());
      setNewCategoryName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
       <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Tag className="w-5 h-5 text-primary" />
                Categories
            </h2>
            <p className="text-sm text-slate-500 mt-1">Manage and view your spending categories</p>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-primary hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all shadow-lg shadow-primary/20 active:scale-95"
          >
            <Plus size={18} />
            Add Category
          </button>
      </div>
      
      {/* Add Category Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setIsAdding(false)}>
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl transform scale-100 transition-all border border-slate-100" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold text-slate-900 mb-4">New Category</h3>
                <form onSubmit={handleSubmitNewCategory} className="space-y-4">
                    <div className="space-y-1">
                         <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</label>
                        <input 
                            autoFocus
                            type="text" 
                            value={newCategoryName}
                            onChange={e => setNewCategoryName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium transition-all"
                            placeholder="e.g., Groceries"
                        />
                    </div>
                    <div className="flex gap-3 pt-2">
                         <button 
                            type="button" 
                            onClick={() => setIsAdding(false)} 
                            className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                         >
                            Cancel
                         </button>
                         <button 
                            type="submit" 
                            className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-primary/20 transition-colors"
                         >
                            Add
                         </button>
                    </div>
                </form>
            </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Items</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Inflow</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Outflow</th>
                         <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Avg. Out</th>
                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {stats.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="py-16 text-center text-slate-400">
                                <div className="flex flex-col items-center justify-center gap-3">
                                    <Tag size={40} className="text-slate-200" />
                                    <p>No categories found.</p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        stats.map((stat) => (
                            <tr key={stat.name} className="group hover:bg-slate-50/80 transition-colors">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border shadow-sm transition-all ${getCategoryStyle(stat.name)}`}>
                                            {stat.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-semibold text-slate-900">{stat.name}</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                        {stat.count}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    {stat.totalIncome > 0 ? (
                                        <div className="flex items-center justify-end gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-lg w-fit ml-auto border border-emerald-100/50">
                                            <TrendingUp size={14} />
                                            <span>+€{stat.totalIncome.toFixed(2)}</span>
                                        </div>
                                    ) : (
                                        <span className="text-slate-300 text-xs">-</span>
                                    )}
                                </td>
                                <td className="py-4 px-6 text-right">
                                    {stat.totalExpense > 0 ? (
                                         <div className="flex items-center justify-end gap-1 text-rose-600 font-medium bg-rose-50 px-2 py-1 rounded-lg w-fit ml-auto border border-rose-100/50">
                                            <TrendingDown size={14} />
                                            <span>-€{stat.totalExpense.toFixed(2)}</span>
                                        </div>
                                    ) : (
                                        <span className="text-slate-300 text-xs">-</span>
                                    )}
                                </td>
                                <td className="py-4 px-6 text-right">
                                     <span className="text-slate-600 text-sm font-medium">
                                        {stat.avgSpending > 0 ? `€${stat.avgSpending.toFixed(2)}` : '-'}
                                     </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <button 
                                        onClick={() => {
                                            if (window.confirm(`Delete category "${stat.name}"?`)) {
                                                onDeleteCategory(stat.name);
                                            }
                                        }}
                                        className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all opacity-0 group-hover:opacity-100"
                                        title="Delete Category"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;