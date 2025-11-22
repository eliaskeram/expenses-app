import React, { useState } from 'react';
import { TransactionType, ParsedTransactionData } from '../types';
import { X, CheckCircle } from 'lucide-react';

interface SmartAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: ParsedTransactionData) => void;
  categories: string[];
}

const SmartAddModal: React.FC<SmartAddModalProps> = ({ isOpen, onClose, onAdd, categories }) => {
  // Manual State
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  if (!isOpen) return null;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description || !category) return;

    onAdd({
      amount: parseFloat(amount),
      description,
      category,
      type,
      date
    });
    
    // Reset
    setAmount('');
    setDescription('');
    setCategory('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-2xl border border-slate-200 shadow-2xl overflow-hidden transform transition-all scale-100">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900">Add Transaction</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
        </div>

        <div className="p-6">
            <form onSubmit={handleManualSubmit} className="space-y-4">
                <div className="flex gap-2">
                    <button 
                        type="button" 
                        onClick={() => setType(TransactionType.EXPENSE)}
                        className={`flex-1 py-2 rounded-lg border text-sm font-medium ${type === TransactionType.EXPENSE ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                    >
                        Outcome
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setType(TransactionType.INCOME)}
                        className={`flex-1 py-2 rounded-lg border text-sm font-medium ${type === TransactionType.INCOME ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                    >
                        Income
                    </button>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</label>
                    <input 
                        type="number" 
                        step="0.01" 
                        required
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-primary outline-none transition-shadow"
                        placeholder="0.00"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Description</label>
                    <input 
                        type="text" 
                        required
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-primary outline-none transition-shadow"
                        placeholder="What was it for?"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</label>
                        <input 
                            type="text" 
                            required
                            list="categories"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-primary outline-none transition-shadow"
                            placeholder="Select or type"
                        />
                        <datalist id="categories">
                            {categories.map(cat => (
                                <option key={cat} value={cat} />
                            ))}
                        </datalist>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</label>
                        <input 
                            type="date" 
                            required
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-primary outline-none transition-shadow"
                        />
                    </div>
                </div>

                <button 
                    type="submit"
                    className="w-full bg-slate-900 text-white hover:bg-slate-800 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all mt-4 shadow-lg"
                >
                    <CheckCircle size={18} />
                    Save Transaction
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default SmartAddModal;