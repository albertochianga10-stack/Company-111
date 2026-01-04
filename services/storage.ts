
import { Product, Customer, Sale, User, Expense, Investment } from '../types';

const KEYS = {
  PRODUCTS: 'applemar_products',
  CUSTOMERS: 'applemar_customers',
  SALES: 'applemar_sales',
  USER: 'applemar_user',
  EXPENSES: 'applemar_expenses',
  INVESTMENTS: 'applemar_investments'
};

export const storage = {
  getProducts: (): Product[] => JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]'),
  saveProducts: (data: Product[]) => localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(data)),
  
  getCustomers: (): Customer[] => JSON.parse(localStorage.getItem(KEYS.CUSTOMERS) || '[]'),
  saveCustomers: (data: Customer[]) => localStorage.setItem(KEYS.CUSTOMERS, JSON.stringify(data)),
  
  getSales: (): Sale[] => JSON.parse(localStorage.getItem(KEYS.SALES) || '[]'),
  saveSales: (data: Sale[]) => localStorage.setItem(KEYS.SALES, JSON.stringify(data)),
  
  getExpenses: (): Expense[] => JSON.parse(localStorage.getItem(KEYS.EXPENSES) || '[]'),
  saveExpenses: (data: Expense[]) => localStorage.setItem(KEYS.EXPENSES, JSON.stringify(data)),

  getInvestments: (): Investment[] => JSON.parse(localStorage.getItem(KEYS.INVESTMENTS) || '[]'),
  saveInvestments: (data: Investment[]) => localStorage.setItem(KEYS.INVESTMENTS, JSON.stringify(data)),

  getUser: (): User | null => JSON.parse(localStorage.getItem(KEYS.USER) || 'null'),
  saveUser: (user: User | null) => localStorage.setItem(KEYS.USER, JSON.stringify(user)),

  clearAll: () => {
    Object.values(KEYS).forEach(key => localStorage.removeItem(key));
  }
};
