
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Expense, Investment } from '../types';
import { Plus, Trash2, Wallet, TrendingUp, Filter, Calendar, X } from 'lucide-react';

const Financials: React.FC = () => {
  const [activeView, setActiveView] = useState<'expenses' | 'investments'>('expenses');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [expenseForm, setExpenseForm] = useState<Omit<Expense, 'id'>>({
    description: '',
    amount: 0,
    category: 'Outros',
    date: new Date().toISOString().split('T')[0]
  });

  const [investmentForm, setInvestmentForm] = useState<Omit<Investment, 'id'>>({
    title: '',
    amount: 0,
    type: 'Outros',
    date: new Date().toISOString().split('T')[0],
    status: 'Pendente'
  });

  useEffect(() => {
    setExpenses(storage.getExpenses());
    setInvestments(storage.getInvestments());
  }, []);

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const newExpense = { ...expenseForm, id: Math.random().toString(36).substr(2, 9) };
    const updated = [...expenses, newExpense];
    setExpenses(updated);
    storage.saveExpenses(updated);
    setIsModalOpen(false);
  };

  const handleSaveInvestment = (e: React.FormEvent) => {
    e.preventDefault();
    const newInv = { ...investmentForm, id: Math.random().toString(36).substr(2, 9) };
    const updated = [...investments, newInv];
    setInvestments(updated);
    storage.saveInvestments(updated);
    setIsModalOpen(false);
  };

  const deleteExpense = (id: string) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    storage.saveExpenses(updated);
  };

  const deleteInvestment = (id: string) => {
    const updated = investments.filter(i => i.id !== id);
    setInvestments(updated);
    storage.saveInvestments(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-fit">
          <button onClick={() => setActiveView('expenses')} className={`px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeView === 'expenses' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400'}`}>
            <Wallet size={16} /> Despesas
          </button>
          <button onClick={() => setActiveView('investments')} className={`px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeView === 'investments' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400'}`}>
            <TrendingUp size={16} /> Investimentos
          </button>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-black transition shadow-xl">
          <Plus size={18} /> Novo Registo
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {activeView === 'expenses' ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                 <tr><th className="px-8 py-6">Data</th><th className="px-8 py-6">Descrição</th><th className="px-8 py-6">Categoria</th><th className="px-8 py-6">Valor</th><th className="px-8 py-6 text-right">Acção</th></tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {expenses.map(exp => (
                   <tr key={exp.id} className="hover:bg-gray-50 group">
                     <td className="px-8 py-5 text-sm text-gray-400">{exp.date}</td>
                     <td className="px-8 py-5 font-bold">{exp.description}</td>
                     <td className="px-8 py-5"><span className="text-[10px] bg-slate-100 px-3 py-1 rounded-full font-bold uppercase">{exp.category}</span></td>
                     <td className="px-8 py-5 font-black text-red-500">{exp.amount.toLocaleString()} AOA</td>
                     <td className="px-8 py-5 text-right"><button onClick={() => deleteExpense(exp.id)} className="text-gray-200 group-hover:text-red-500 transition-colors"><Trash2 size={16}/></button></td>
                   </tr>
                 )).reverse()}
                 {expenses.length === 0 && <tr><td colSpan={5} className="py-20 text-center text-gray-300 italic">Sem despesas registadas.</td></tr>}
               </tbody>
             </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {investments.map(inv => (
               <div key={inv.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative group">
                  <button onClick={() => deleteInvestment(inv.id)} className="absolute top-6 right-6 text-gray-200 group-hover:text-red-500"><Trash2 size={16}/></button>
                  <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">{inv.type}</div>
                  <h4 className="text-xl font-black mb-4">{inv.title}</h4>
                  <div className="text-3xl font-black text-slate-800 mb-6">{inv.amount.toLocaleString()} <span className="text-xs text-gray-400">AOA</span></div>
                  <div className="flex justify-between items-center pt-6 border-t border-dashed">
                    <span className="text-xs text-gray-400">{inv.date}</span>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${inv.status === 'Concluido' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                      {inv.status}
                    </span>
                  </div>
               </div>
             ))}
             {investments.length === 0 && <div className="col-span-full py-20 text-center text-gray-300 italic">Sem investimentos registados.</div>}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-8 py-6 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-black uppercase tracking-widest">Novo Registo Financeiro</h3>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={activeView === 'expenses' ? handleSaveExpense : handleSaveInvestment} className="p-8 space-y-4">
              {activeView === 'expenses' ? (
                <>
                  <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Descrição</label><input required className="w-full p-3 bg-gray-50 border-none rounded-xl" value={expenseForm.description} onChange={e => setExpenseForm({...expenseForm, description: e.target.value})} /></div>
                  <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Valor (AOA)</label><input type="number" required className="w-full p-3 bg-gray-50 border-none rounded-xl" value={expenseForm.amount} onChange={e => setExpenseForm({...expenseForm, amount: Number(e.target.value)})} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Categoria</label><select className="w-full p-3 bg-gray-50 border-none rounded-xl" value={expenseForm.category} onChange={e => setExpenseForm({...expenseForm, category: e.target.value as any})}><option>Salarios</option><option>Aluguer</option><option>Logistica</option><option>Manutencao</option><option>Outros</option></select></div>
                    <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Data</label><input type="date" className="w-full p-3 bg-gray-50 border-none rounded-xl" value={expenseForm.date} onChange={e => setExpenseForm({...expenseForm, date: e.target.value})} /></div>
                  </div>
                </>
              ) : (
                <>
                  <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Título do Investimento</label><input required className="w-full p-3 bg-gray-50 border-none rounded-xl" value={investmentForm.title} onChange={e => setInvestmentForm({...investmentForm, title: e.target.value})} /></div>
                  <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Valor (AOA)</label><input type="number" required className="w-full p-3 bg-gray-50 border-none rounded-xl" value={investmentForm.amount} onChange={e => setInvestmentForm({...investmentForm, amount: Number(e.target.value)})} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Tipo</label><select className="w-full p-3 bg-gray-50 border-none rounded-xl" value={investmentForm.type} onChange={e => setInvestmentForm({...investmentForm, type: e.target.value as any})}><option>Equipamento</option><option>Expansao</option><option>Marketing</option><option>Outros</option></select></div>
                    <div><label className="text-[10px] font-black text-gray-400 uppercase block mb-1">Status</label><select className="w-full p-3 bg-gray-50 border-none rounded-xl" value={investmentForm.status} onChange={e => setInvestmentForm({...investmentForm, status: e.target.value as any})}><option>Pendente</option><option>Concluido</option></select></div>
                  </div>
                </>
              )}
              <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest mt-4">Confirmar Registo</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Financials;
