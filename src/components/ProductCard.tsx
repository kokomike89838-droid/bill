
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../lib/products';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { Button } from './ui/Button';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2">
          <span className="text-xs font-medium text-indigo-600">{product.category}</span>
          <Link to={`/product/${product.id}`}>
            <h3 className="mt-1 text-lg font-semibold text-gray-900 line-clamp-1 group-hover:text-indigo-600">
              {product.name}
            </h3>
          </Link>
        </div>
        <p className="mb-4 text-sm text-gray-500 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">{formatPrice(product.price)}</span>
          <Button
            size="sm"
            onClick={() => addToCart(product)}
            className="gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};
