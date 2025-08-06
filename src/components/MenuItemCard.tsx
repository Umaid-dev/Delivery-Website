import React from 'react';
import { Plus } from 'lucide-react';
import { MenuItem, Restaurant, CartItem } from '../types';
import { useCart } from '../context/CartContext';

interface MenuItemCardProps {
  menuItem: MenuItem;
  restaurant: Restaurant;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ menuItem, restaurant }) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: `${restaurant.id}-${menuItem.id}-${Date.now()}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      menuItem,
      quantity: 1,
      customizations: [],
      totalPrice: menuItem.price,
    };
    addItem(cartItem);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex">
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{menuItem.name}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{menuItem.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-emerald-600">
                  ${menuItem.price.toFixed(2)}
                </span>
                {menuItem.isPopular && (
                  <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-medium">
                    Popular
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative w-32 h-32 flex-shrink-0">
          <img
            src={menuItem.image}
            alt={menuItem.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={handleAddToCart}
            className="absolute bottom-2 right-2 bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-full shadow-lg transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;