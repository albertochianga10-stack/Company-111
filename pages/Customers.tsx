
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Customer } from '../types';
import { Plus, Search, Trash2, Mail, Phone, MapPin } from 'lucide-react';

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<Omit<Customer, 'id'>>({
    name: '',
    email: '',
    phone: '',
    address: '',
    nif: ''
  });

  useEffect(() => {
    setCustomers(storage.getCustomers());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newCustomer = { ...formData, id: Math.random().toString(36).substr(2, 9) };
    const updated = [...customers, newCustomer];
    setCustomers(updated);
    storage.saveCustomers(updated);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '', address: '', nif: '' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Excluir este cliente?')) {
      const updated = customers.filter(c => c.id !== id);
      setCustomers(updated);
      storage.saveCustomers(updated);
    }
  };

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Pesquisar clientes por nome ou telefone..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} /> Novo Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(customer => (
          <div key={customer.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
            <button 
              onClick={() => handleDelete(customer.id)}
              className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={18} />
            </button>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl uppercase">
                {customer.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-800">{customer.name}</h4>
                <p className="text-xs text-gray-400 font-mono">NIF: {customer.nif || 'N/A'}</p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2"><Mail size={14} className="text-gray-400" /> {customer.email}</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-gray-400" /> {customer.phone}</div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> {customer.address}</div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center text-gray-400 italic">Nenhum cliente registado.</div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="font-bold text-lg">Registar Cliente</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">&times;</button>
            </div>
            <form onSubmit={handleSave} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nome Completo</label>
                <input required className="w-full px-4 py-2 border rounded-lg" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Telefone</label>
                <input required className="w-full px-4 py-2 border rounded-lg" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">NIF (Opcional)</label>
                <input className="w-full px-4 py-2 border rounded-lg font-mono" value={formData.nif} onChange={e => setFormData({...formData, nif: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">E-mail</label>
                <input type="email" required className="w-full px-4 py-2 border rounded-lg" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Endereço</label>
                <input required className="w-full px-4 py-2 border rounded-lg" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <button type="submit" className="md:col-span-2 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">Registar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
