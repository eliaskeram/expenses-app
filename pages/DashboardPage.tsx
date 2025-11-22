import React, { useMemo } from 'react';
import { Transaction, TransactionType } from '../types';
import { Activity, Euro, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, Legend 
} from 'recharts';

interface DashboardPageProps {
  transactions: Transaction[];
}

const DashboardPage: React.FC<DashboardPageProps> = ({ transactions }) => {
  
  const summary = useMemo(() => {
    return transactions.reduce(
      (acc, t) => {
        if (t.type === TransactionType.INCOME) {
          acc.income += t.amount;
        } else {
          acc.expense += t.amount;
        }
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }, [transactions]);

  const balance = summary.income - summary.expense;

  const chartData = useMemo(() => {
    const groups: Record<string, { date: string, income: number, expense: number }> = {};
    
    transactions.forEach(t => {
      if (!groups[t.date]) {
        groups[t.date] = { date: t.date, income: 0, expense: 0 };
      }
      if (t.type === TransactionType.INCOME) {
        groups[t.date].income += t.amount;
      } else {
        groups[t.date].expense += t.amount;
      }
    });

    return Object.values(groups)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-7);
  }, [transactions]);

  const spendingByCategory = useMemo(() => {
    const cats: Record<string, number> = {};
    transactions.filter(t => t.type === TransactionType.EXPENSE).forEach(t => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
    return Object.entries(cats)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
  }, [transactions]);

  const { stackedData, allCategories } = useMemo(() => {
    const groups: Record<string, unknown> = {};
    const categories = new Set<string>();

    const expenses = transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    expenses.forEach(t => {
      if (!groups[t.date]) {
        groups[t.date] = { date: t.date };
      }
      if (!groups[t.date][t.category]) {
        groups[t.date][t.category] = 0;
      }
      groups[t.date][t.category] += t.amount;
      categories.add(t.category);
    });

    const data = Object.values(groups).slice(-7);

    return { stackedData: data, allCategories: Array.from(categories) };
  }, [transactions]);

  const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#3b82f6', '#ef4444'];

  return (
    <div className="space-y-6 pb-20 md:pb-0 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl shadow-lg shadow-indigo-200 relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Euro size={120} />
          </div>
          <h3 className="text-indigo-100 text-sm font-medium mb-1">Total Balance</h3>
          <p className="text-4xl font-bold">€{balance.toFixed(2)}</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300 bg-white/10 w-fit px-2 py-1 rounded-full backdrop-blur-sm border border-white/10">
            <Activity size={12} />
            <span>Updated just now</span>
          </div>
        </div>

        {/* Income Card */}
        <div className="bg-surface p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
                <ArrowUpRight size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xs font-bold px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-wider">Income</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium mb-1">Total Income</h3>
          <p className="text-3xl font-bold text-emerald-600 tracking-tight">+€{summary.income.toFixed(2)}</p>
        </div>

        {/* Expense Card */}
        <div className="bg-surface p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
           <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/20 group-hover:scale-110 transition-transform duration-300">
                <ArrowDownRight size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xs font-bold px-2 py-1 rounded-lg bg-rose-50 text-rose-600 border border-rose-100 uppercase tracking-wider">Outcome</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium mb-1">Total Outcome</h3>
          <p className="text-3xl font-bold text-rose-600 tracking-tight">-€{summary.expense.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Area Chart */}
        <div className="bg-surface p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `€${value}`}/>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#0f172a' }}
                    formatter={(value: number) => [`€${value}`, undefined]}
                />
                <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
                <Area type="monotone" dataKey="expense" name="Outcome" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart Categories */}
        <div className="bg-surface p-6 rounded-2xl border border-slate-100 shadow-sm">
           <h3 className="text-lg font-semibold text-slate-900 mb-6">Top Outcomes</h3>
           <div className="h-[300px] w-full">
            {spendingByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={spendingByCategory} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={false} />
                    <XAxis type="number" stroke="#94a3b8" fontSize={12} hide />
                    <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={80} tickLine={false} axisLine={false} />
                    <Tooltip 
                        cursor={{fill: '#f1f5f9', opacity: 0.5}}
                        contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: number) => [`€${value}`, 'Amount']}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                        {spendingByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-full text-slate-400">
                    No outcomes yet
                </div>
            )}
           </div>
        </div>
      </div>

      {/* Stacked Bar Chart */}
      <div className="bg-surface p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Outcome Trends by Category</h3>
          <div className="h-[300px] w-full">
            {stackedData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stackedData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `€${value}`}/>
                        <Tooltip 
                            cursor={{fill: '#f1f5f9', opacity: 0.5}}
                            contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            formatter={(value: number) => [`€${value.toFixed(2)}`]}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        {allCategories.map((cat, index) => (
                            <Bar 
                                key={cat} 
                                dataKey={cat} 
                                stackId="a" 
                                fill={COLORS[index % COLORS.length]}
                                barSize={40}
                            />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                 <div className="flex items-center justify-center h-full text-slate-400">
                    No data available for trends
                </div>
            )}
          </div>
      </div>

    </div>
  );
};

export default DashboardPage;