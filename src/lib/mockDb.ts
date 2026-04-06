import { Product } from './products';
import { User, ShippingAddress, Order } from '../types';

// Types

const STORAGE_KEYS = {
  USERS: 'app_users',
  PRODUCTS: 'app_products',
  ORDERS: 'app_orders',
  CURRENT_USER: 'app_current_user',
};

// Helper to simulate async operations
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Initial Data
const initialUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
  },
  {
    id: '2',
    email: 'user@example.com',
    name: 'Demo User',
    role: 'user',
  },
];

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    rating: 4.5,
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Track your fitness and stay connected with this smart watch.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    rating: 4.2,
  },
  {
    id: '3',
    name: 'Running Shoes',
    description: 'Comfortable running shoes for your daily workouts.',
    price: 89.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    rating: 4.8,
  },
];

// Mock DB Implementation
export const mockDb = {
  // Users
  getUsers: async (): Promise<User[]> => {
    await delay(200);
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    if (users) {
      return JSON.parse(users);
    }
    // Seed initial users if none exist
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));
    return initialUsers;
  },

  getUser: async (id: string): Promise<User | undefined> => {
    await delay(200);
    const users = await mockDb.getUsers();
    return users.find((u) => u.id === id);
  },

  getUserByEmail: async (email: string): Promise<User | undefined> => {
    await delay(200);
    const users = await mockDb.getUsers();
    return users.find((u) => u.email === email);
  },

  createUser: async (user: User): Promise<User> => {
    await delay(200);
    const users = await mockDb.getUsers();
    users.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return user;
  },

  updateUser: async (id: string, updates: Partial<User>): Promise<User | undefined> => {
    await delay(200);
    const users = await mockDb.getUsers();
    const index = users.findIndex((u) => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      return users[index];
    }
    return undefined;
  },

  // Products
  getProducts: async (): Promise<Product[]> => {
    await delay(200);
    const products = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!products) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(initialProducts));
      return initialProducts;
    }
    return JSON.parse(products);
  },

  addProduct: async (product: Omit<Product, 'id'>): Promise<Product> => {
    await delay(200);
    const products = await mockDb.getProducts();
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
    products.push(newProduct);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return newProduct;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await delay(200);
    const products = await mockDb.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
  },

  // Orders
  createOrder: async (order: Omit<Order, 'id' | 'createdAt'>): Promise<Order> => {
    await delay(200);
    const orders = localStorage.getItem(STORAGE_KEYS.ORDERS);
    const parsedOrders: Order[] = orders ? JSON.parse(orders) : [];
    const newOrder: Order = {
      ...order,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    parsedOrders.push(newOrder);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(parsedOrders));
    return newOrder;
  },

  getOrders: async (): Promise<Order[]> => {
    await delay(200);
    const orders = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return orders ? JSON.parse(orders) : [];
  },
};
