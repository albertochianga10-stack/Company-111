
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // Selling price
  costPrice: number; // Purchase price for profit calculation
  stock: number;
  unit: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  nif?: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  costPrice: number; // Snapshot at time of sale
}

export interface Sale {
  id: string;
  customerId: string;
  customerName: string;
  items: SaleItem[];
  total: number;
  profit: number; // (Total - Sum of item costPrices)
  date: string;
  paymentMethod: 'Cash' | 'Multicaixa' | 'Transferencia';
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: 'Salarios' | 'Aluguer' | 'Logistica' | 'Manutencao' | 'Outros';
  date: string;
}

export interface Investment {
  id: string;
  title: string;
  amount: number;
  type: 'Equipamento' | 'Expansao' | 'Marketing' | 'Outros';
  expectedReturn?: string;
  date: string;
  status: 'Pendente' | 'Concluido';
}

export interface User {
  username: string;
  email: string;
  location: string;
  isLoggedIn: boolean;
}

export const ANGOLA_PROVINCES = [
  "Bengo", "Benguela", "Bié", "Cabinda", "Cuando Cubango", "Cuanza Norte",
  "Cuanza Sul", "Cunene", "Huambo", "Huíla", "Luanda", "Lunda Norte",
  "Lunda Sul", "Malanje", "Moxico", "Namibe", "Uíge", "Zaire"
];
