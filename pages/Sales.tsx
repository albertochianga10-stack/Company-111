
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Product, Sale, SaleItem, Customer } from '../types';
import { ShoppingCart, Plus, Minus, Trash2, CheckCircle, Search, History, Printer, X } from 'lucide-react';

const Sales: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pos' | 'history'>('pos');
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<Sale['paymentMethod']>('Cash');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Sale | null>(null);

  useEffect(() => {
    setProducts(storage.getProducts());
    setCustomers(storage.getCustomers());
    setSales(storage.getSales());
  }, []);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return alert('Sem stock!');
    const existing = cart.find(i => i.productId === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) return alert('Limite de stock!');
      setCart(cart.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { 
        productId: product.id, 
        name: product.name, 
        price: product.price, 
        costPrice: product.costPrice || 0, // Store cost for profit calc
        quantity: 1 
      }]);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0 || !selectedCustomerId) return alert('Complete os dados da venda!');

    const customer = customers.find(c => c.id === selectedCustomerId);
    const total = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const totalCost = cart.reduce((acc, i) => acc + (i.costPrice * i.quantity), 0);
    const profit = total - totalCost;

    const newSale: Sale = {
      id: `FT-${Math.random().toString(36).substr(2, 6).toUpperCase()}-${new Date().getFullYear()}`,
      customerId: selectedCustomerId,
      customerName: customer?.name || 'Cliente Geral',
      items: cart,
      total,
      profit,
      date: new Date().toISOString(),
      paymentMethod
    };

    const allSales = [...storage.getSales(), newSale];
    storage.saveSales(allSales);
    setSales(allSales);

    const allProducts = storage.getProducts();
    const updatedProducts = allProducts.map(p => {
      const cartItem = cart.find(ci => ci.productId === p.id);
      if (cartItem) return { ...p, stock: p.stock - cartItem.quantity };
      return p;
    });
    storage.saveProducts(updatedProducts);
    setProducts(updatedProducts);

    alert('Venda emitida com sucesso!');
    setCart([]);
    setSelectedCustomerId('');
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) && p.stock > 0
  );

  return (
    <div className="space-y-6">
      <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 w-fit no-print">
        <button onClick={() => setActiveTab('pos')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'pos' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}>POS</button>
        <button onClick={() => setActiveTab('history')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'history' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}>Histórico</button>
      </div>

      {activeTab === 'pos' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input placeholder="Produto..." className="w-full pl-12 pr-4 py-4 bg-white border-none rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProducts.map(p => (
                <button key={p.id} onClick={() => addToCart(p)} className="bg-white p-5 rounded-2xl border border-gray-100 text-left hover:border-blue-500 transition-all active:scale-95 group shadow-sm">
                  <div className="text-[10px] font-bold text-blue-500 uppercase mb-1">{p.category}</div>
                  <div className="font-bold text-gray-800 line-clamp-1">{p.name}</div>
                  <div className="text-gray-900 font-black mt-3">{p.price.toLocaleString()} AOA</div>
                  <div className="mt-4 flex items-center justify-between">
                     <span className="text-[10px] font-bold text-gray-400">Stock: {p.stock}</span>
                     <Plus size={16} className="text-gray-300 group-hover:text-blue-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-fit">
            <h3 className="font-black text-xl mb-6">Carrinho</h3>
            <div className="mb-6">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Cliente</label>
              <select className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm outline-none" value={selectedCustomerId} onChange={e => setSelectedCustomerId(e.target.value)}>
                <option value="">-- Selecione --</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.productId} className="flex flex-col gap-1 p-3 bg-gray-50 rounded-xl">
                  <div className="flex justify-between items-center"><span className="font-bold text-sm">{item.name}</span> <button onClick={() => setCart(cart.filter(i => i.productId !== item.productId))} className="text-red-300"><Trash2 size={14}/></button></div>
                  <div className="flex justify-between text-xs font-black text-blue-600"><span>{item.quantity}x</span> <span>{(item.price * item.quantity).toLocaleString()} AOA</span></div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-6">
              <div className="flex justify-between font-black text-lg"><span>Total:</span> <span>{cart.reduce((a,i) => a+(i.price*i.quantity), 0).toLocaleString()} AOA</span></div>
              <button disabled={cart.length === 0} onClick={handleCheckout} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest disabled:opacity-20 transition-all">Emitir Venda</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-black tracking-widest">
              <tr><th className="px-8 py-5">Fatura</th><th className="px-8 py-5">Cliente</th><th className="px-8 py-5">Valor</th><th className="px-8 py-5">Lucro</th><th className="px-8 py-5 text-right">Ação</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sales.map(s => (
                <tr key={s.id} className="text-sm">
                  <td className="px-8 py-4 font-bold text-blue-600">{s.id}</td>
                  <td className="px-8 py-4">{s.customerName}</td>
                  <td className="px-8 py-4 font-black">{s.total.toLocaleString()} AOA</td>
                  <td className="px-8 py-4 text-emerald-600 font-bold">{s.profit?.toLocaleString()} AOA</td>
                  <td className="px-8 py-4 text-right">
                    <button onClick={() => setSelectedInvoice(s)} className="text-gray-300 hover:text-blue-600"><Printer size={16}/></button>
                  </td>
                </tr>
              )).reverse()}
            </tbody>
          </table>
        </div>
      )}

      {selectedInvoice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 no-print">
          <div className="bg-white rounded-3xl w-full max-w-lg p-10 relative">
            <button className="absolute top-6 right-6" onClick={() => setSelectedInvoice(null)}><X /></button>
            <h2 className="text-3xl font-black italic mb-8">APPLEMAR</h2>
            <div className="space-y-2 mb-8 text-sm">
              <p><b>Fatura:</b> {selectedInvoice.id}</p>
              <p><b>Cliente:</b> {selectedInvoice.customerName}</p>
              <p><b>Data:</b> {new Date(selectedInvoice.date).toLocaleDateString()}</p>
            </div>
            <table className="w-full border-y py-4 text-xs mb-8">
              {selectedInvoice.items.map(i => (
                <tr key={i.productId} className="py-2"><td className="py-2">{i.name}</td><td className="text-right">{i.quantity}x {i.price.toLocaleString()}</td></tr>
              ))}
            </table>
            <div className="text-right text-2xl font-black mb-10">{selectedInvoice.total.toLocaleString()} AOA</div>
            <button onClick={() => window.print()} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase">Imprimir PDF</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;
