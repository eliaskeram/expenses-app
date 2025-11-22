import React from 'react';
import { LayoutDashboard, List, PlusCircle, Wallet, Tags } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAddModal: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onOpenAddModal }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: List },
    { id: 'categories', label: 'Categories', icon: Tags },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-surface border-r border-slate-200 h-screen sticky top-0 z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
            <Wallet className="text-white w-7 h-7" strokeWidth={2} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">SpendWise</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <button
            onClick={onOpenAddModal}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-indigo-600 hover:from-indigo-500 hover:to-indigo-600 text-white py-3 px-4 rounded-xl shadow-lg shadow-primary/20 transition-all transform hover:scale-[1.02] active:scale-95 font-semibold"
        >
            <PlusCircle className="w-5 h-5" />
            <span>Add New</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;