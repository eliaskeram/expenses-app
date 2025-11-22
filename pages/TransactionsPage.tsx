import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { ArrowDownCircle, ArrowUpCircle, Search, Trash2, Calendar } from 'lucide-react';

interface TransactionsPageProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionsPage: React.FC<TransactionsPageProps> = ({ transactions, onDelete }) => {
  const [filter, setFilter] = useState('');

  const filtered = transactions.filter(t => 
    t.description.toLowerCase().includes(filter.toLowerCase()) ||
    t.category.toLowerCase().includes(filter.toLowerCase())
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-surface rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full max-h-[calc(100vh-2rem)] animate-fade-in">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
        <h2 className="text-xl font-semibold text-slate-900">History</h2>
        <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
                type="text" 
                placeholder="Search..." 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-400"
            />
        </div>
      </div>
      
      <div className="overflow-y-auto flex-1 p-2 bg-white">
        {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                <p>No transactions found.</p>
            </div>
        ) : (
            <div className="space-y-2">
                {filtered.map(t => (
                    <div key={t.id} className="group flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full ${t.type === TransactionType.INCOME ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                {t.type === TransactionType.INCOME ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                            </div>
                            <div>
                                <p className="text-slate-900 font-medium">{t.description}</p>
                                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-600">{t.category}</span>
                                    <span className="flex items-center gap-1"><Calendar size={10} /> {t.date}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className={`font-semibold ${t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-slate-900'}`}>
                                {t.type === TransactionType.INCOME ? '+' : '-'}€{t.amount.toFixed(2)}
                            </span>
                            <button 
                                onClick={() => onDelete(t.id)}
                                className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default TransactionsPage;