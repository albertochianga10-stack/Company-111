
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Product } from '../types';
import { Plus, Search, Trash2, Edit2, Download, Package, Layers, X, TrendingUp } from 'lucide-react';

const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    category: 'Geral',
    price: 0,
    costPrice: 0,
    stock: 0,
    unit: 'Unidade'
  });

  useEffect(() => {
    setProducts(storage.getProducts());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.price < 0 || formData.costPrice < 0) return alert('Preços não podem ser negativos.');

    let updated;
    if (editingProduct) {
      updated = products.map(p => p.id === editingProduct.id ? { ...formData, id: p.id } : p);
    } else {
      const newProduct = { ...formData, id: `PRD-${Math.random().toString(36).substr(2, 6).toUpperCase()}` };
      updated = [...products, newProduct];
    }
    setProducts(updated);
    storage.saveProducts(updated);
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: '', category: 'Geral', price: 0, costPrice: 0, stock: 0, unit: 'Unidade' });
  };

  const calculateMargin = (price: number, cost: number) => {
    if (price <= 0) return 0;
    return (((price - cost) / price) * 100).toFixed(1);
  };

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between no-print">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Pesquisar no inventário..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-black transition shadow-lg flex items-center gap-2"
        >
          <Plus size={18} /> Novo Artigo
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden card">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <tr>
                <th className="px-8 py-6">ID</th>
                <th className="px-8 py-6">Descrição</th>
                <th className="px-8 py-6">P. Custo</th>
                <th className="px-8 py-6">P. Venda</th>
                <th className="px-8 py-6">Margem</th>
                <th className="px-8 py-6">Stock</th>
                <th className="px-8 py-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(product => {
                const margin = calculateMargin(product.price, product.costPrice);
                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-8 py-5 font-mono text-[10px] text-gray-400">{product.id}</td>
                    <td className="px-8 py-5">
                      <div className="font-bold text-gray-800">{product.name}</div>
                      <div className="text-[10px] text-gray-300">{product.category}</div>
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-500">{product.costPrice?.toLocaleString() || 0} AOA</td>
                    <td className="px-8 py-5 text-sm font-black text-blue-600">{product.price.toLocaleString()} AOA</td>
                    <td className="px-8 py-5">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${Number(margin) > 20 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        {margin}%
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className={`font-black text-sm ${product.stock < 10 ? 'text-red-500' : 'text-slate-700'}`}>
                        {product.stock} {product.unit}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditingProduct(product); setFormData({...product}); setIsModalOpen(true); }} className="p-2 hover:text-blue-600"><Edit2 size={16} /></button>
                        <button onClick={() => { if(confirm('Excluir?')) { const u = products.filter(p => p.id !== product.id); setProducts(u); storage.saveProducts(u); } }} className="p-2 hover:text-red-600"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-8 py-6 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-black uppercase tracking-widest">{editingProduct ? 'Editar' : 'Novo'} Artigo</h3>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Nome do Produto</label>
                <input required className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">P. Custo (AOA)</label>
                  <input type="number" required className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl" value={formData.costPrice} onChange={e => setFormData({...formData, costPrice: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">P. Venda (AOA)</label>
                  <input type="number" required className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Stock</label>
                  <input type="number" required className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl" value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Unidade</label>
                  <select className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl" value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}>
                    <option>Unidade</option><option>Caixa</option><option>Saco</option><option>Kg</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase shadow-lg shadow-blue-100">Salvar Artigo</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
