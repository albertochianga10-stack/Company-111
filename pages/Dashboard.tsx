
import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { storage } from '../services/storage';
import { getBusinessAdvice } from '../services/gemini';
import { TrendingUp, Users, ShoppingBag, DollarSign, Sparkles, Download, FileJson, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Product, Sale, Customer, Expense } from '../types';

const Dashboard: React.FC = () => {
  const [data, setData] = useState<{
    products: Product[];
    sales: Sale[];
    customers: Customer[];
    expenses: Expense[];
  }>({ products: [], sales: [], customers: [], expenses: [] });
  
  const [advice, setAdvice] = useState<string>('Analisando saúde financeira...');

  useEffect(() => {
    const products = storage.getProducts();
    const sales = storage.getSales();
    const customers = storage.getCustomers();
    const expenses = storage.getExpenses();
    setData({ products, sales, customers, expenses });

    const fetchAdvice = async () => {
      if (sales.length === 0) {
        setAdvice("Bem-vindo à Applemar! Registe stock e inicie as vendas para análise.");
        return;
      }
      const revenue = sales.reduce((acc, s) => acc + s.total, 0);
      const profit = sales.reduce((acc, s) => acc + (s.profit || 0), 0);
      const topProduct = products.length > 0 ? products[0].name : "Nenhum";
      const result = await getBusinessAdvice(sales.length, revenue, topProduct);
      setAdvice(result || "Sem conselhos no momento.");
    };

    fetchAdvice();
  }, []);

  const totalRevenue = data.sales.reduce((acc, s) => acc + s.total, 0);
  const totalProfit = data.sales.reduce((acc, s) => acc + (s.profit || 0), 0);
  const totalExpenses = data.expenses.reduce((acc, e) => acc + e.amount, 0);
  const netProfit = totalProfit - totalExpenses;

  const chartData = data.sales.slice(-7).map(s => ({
    date: new Date(s.date).toLocaleDateString('pt-AO', { day: '2-digit', month: 'short' }),
    Receita: s.total,
    Lucro: s.profit || 0
  }));

  const expenseData = [
    { name: 'Receita', value: totalRevenue, fill: '#3b82f6' },
    { name: 'Despesas', value: totalExpenses, fill: '#ef4444' },
    { name: 'Lucro Líquido', value: netProfit, fill: '#10b981' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center no-print">
        <h2 className="text-2xl font-bold text-gray-800">Análise de Performance</h2>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-md">
            <Download size={16} /> Relatório de Gestão
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Receita Bruta" value={`${totalRevenue.toLocaleString()} AOA`} icon={DollarSign} color="text-blue-600" />
        <StatCard title="Lucro Bruto" value={`${totalProfit.toLocaleString()} AOA`} icon={ArrowUpRight} color="text-emerald-600" />
        <StatCard title="Despesas" value={`${totalExpenses.toLocaleString()} AOA`} icon={ArrowDownRight} color="text-red-600" />
        <StatCard title="Lucro Líquido" value={`${netProfit.toLocaleString()} AOA`} icon={Sparkles} color="text-purple-600" isMain />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 card">
          <h3 className="font-semibold text-gray-800 mb-6">Receita vs Lucro Bruto (Tendência)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis dataKey="date" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="Receita" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                <Area type="monotone" dataKey="Lucro" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 card">
          <h3 className="font-semibold text-gray-800 mb-6">Comparação Financeira</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseData} layout="vertical" margin={{ left: 40, right: 40 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} style={{ fontSize: 10, fontWeight: 'bold' }} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-2xl text-white relative overflow-hidden no-print">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="text-blue-400" />
          <h3 className="font-bold">Análise Estratégica AI</h3>
        </div>
        <div className="text-sm opacity-90 italic">
          {advice}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color, isMain }: any) => (
  <div className={`p-6 rounded-2xl shadow-sm border border-gray-100 card flex flex-col ${isMain ? 'bg-slate-900 text-white' : 'bg-white text-gray-800'}`}>
    <div className="flex items-center justify-between mb-4">
      <div className={`${color} ${isMain ? 'bg-white' : 'bg-opacity-10'} p-3 rounded-xl`}>
        <Icon size={20} />
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest ${isMain ? 'text-blue-400' : 'text-gray-400'}`}>{title}</span>
    </div>
    <p className="text-xl font-black tracking-tight">{value}</p>
  </div>
);

export default Dashboard;
