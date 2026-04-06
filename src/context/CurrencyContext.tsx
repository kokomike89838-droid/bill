import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CurrencyContextType {
  currencySymbol: string;
  setCurrencySymbol: (symbol: string) => void;
  currencyCode: string;
  setCurrencyCode: (code: string) => void;
  formatPrice: (price: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currencySymbol, setCurrencySymbol] = useState('₦'); // Default to Naira as requested
  const [currencyCode, setCurrencyCode] = useState('NGN');

  const formatPrice = (price: number) => {
    return `${currencySymbol}${price.toFixed(2)}`;
  };

  return (
    <CurrencyContext.Provider value={{ currencySymbol, setCurrencySymbol, currencyCode, setCurrencyCode, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
