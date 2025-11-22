import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import SmartAddModal from './components/SmartAddModal';
import CategoriesPage from './pages/CategoriesPage';
import { Transaction, ParsedTransactionData } from './types.ts';
import { loadTransactions, saveTransactions, loadCategories, saveCategories } from './services/storageService';

const DEFAULT_CATEGORIES = [
    'Food',
    'Transport',
    'Utilities',
    'Entertainment',
    'Salary',
    'Health',
    'Shopping',
    'Housing',
    'Education',
    'Travel',
    'Savings'
];

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    // Lazy initialization to prevent overwriting data on mount and to load initial state correctly
    const [transactions, setTransactions] = useState<Transaction[]>(() => loadTransactions());

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Categories state initialized from storage or defaults
    const [categories, setCategories] = useState<string[]>(() => {
        const stored = loadCategories();
        return stored.length > 0 ? stored : DEFAULT_CATEGORIES;
    });

    useEffect(() => {
        saveTransactions(transactions);
    }, [transactions]);

    useEffect(() => {
        saveCategories(categories);
    }, [categories]);

    const handleAddTransaction = (data: ParsedTransactionData) => {
        const newTransaction: Transaction = {
            id: crypto.randomUUID(),
            ...data
        };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    const handleDeleteTransaction = (id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const handleAddCategory = (name: string) => {
        if (!categories.includes(name)) {
            setCategories(prev => [...prev, name]);
        }
    };

    const handleDeleteCategory = (name: string) => {
        setCategories(prev => prev.filter(c => c !== name));
    };

    return (
        <div className="min-h-screen bg-background text-slate-900 flex font-sans selection:bg-primary/30">
            {/* Sidebar for Desktop */}
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onOpenAddModal={() => setIsAddModalOpen(true)}
            />

            {/* Mobile Navigation */}
            <MobileNav
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onOpenAddModal={() => setIsAddModalOpen(true)}
            />

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
                <div className="max-w-5xl mx-auto h-full">
                    {/* Header */}
                    <header className="flex justify-between items-center mb-8 md:hidden">
                        <h1 className="text-xl font-bold text-slate-900">SpendWise</h1>
                    </header>

                    {activeTab === 'dashboard' && (
                        <DashboardPage transactions={transactions} />
                    )}

                    {activeTab === 'transactions' && (
                        <TransactionsPage transactions={transactions} onDelete={handleDeleteTransaction} />
                    )}

                    {activeTab === 'categories' && (
                        <CategoriesPage
                            categories={categories}
                            transactions={transactions}
                            onAddCategory={handleAddCategory}
                            onDeleteCategory={handleDeleteCategory}
                        />
                    )}
                </div>
            </main>

            {/* Modal */}
            <SmartAddModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddTransaction}
                categories={categories}
            />
        </div>
    );
};

export default App;