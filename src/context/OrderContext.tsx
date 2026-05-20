import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Order, CartItem, ShippingAddress } from '../types';
import { useAuth } from './AuthContext';

interface OrderContextType {
  orders: Order[];
  createOrder: (items: CartItem[], shippingAddress: ShippingAddress) => Order | null;
  getUserOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    const savedOrders = localStorage.getItem('dreamcard_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dreamcard_orders', JSON.stringify(orders));
  }, [orders]);

  const createOrder = (items: CartItem[], shippingAddress: ShippingAddress): Order | null => {
    if (!user) return null;

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    
    const newOrder: Order = {
      id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      items,
      total,
      status: 'processing',
      shippingAddress,
      createdAt: new Date().toISOString()
    };

    setOrders(currentOrders => [...currentOrders, newOrder]);
    return newOrder;
  };

  const getUserOrders = (): Order[] => {
    if (!user) return [];
    return orders.filter(order => order.userId === user.id);
  };

  return (
    <OrderContext.Provider value={{ orders, createOrder, getUserOrders }}>
      {children}
    </OrderContext.Provider>
  );
};
