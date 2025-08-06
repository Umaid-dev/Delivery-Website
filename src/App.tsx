import React, { useState, useMemo } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import RestaurantCard from './components/RestaurantCard';
import RestaurantDetail from './components/RestaurantDetail';
import Cart from './components/Cart';
import OrderTracking from './components/OrderTracking';
import { mockRestaurants, cuisineCategories } from './data/mockData';
import { Restaurant, Order } from './types';
import { useCart } from './context/CartContext';

type View = 'home' | 'restaurant' | 'checkout' | 'tracking';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const { state, clearCart } = useCart();

  const filteredRestaurants = useMemo(() => {
    let filtered = mockRestaurants;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(restaurant => restaurant.cuisine === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  const handleRestaurantSelect = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentView('restaurant');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedRestaurant(null);
  };

  const handleCheckout = () => {
    if (state.items.length === 0) return;

    // Create order
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      restaurantName: state.items[0].restaurantName,
      items: state.items,
      subtotal: state.total,
      deliveryFee: 2.99,
      total: state.total + 2.99,
      status: 'preparing',
      estimatedDelivery: '25-40 min',
      orderTime: new Date().toLocaleTimeString(),
    };

    setCurrentOrder(order);
    clearCart();
    setIsCartOpen(false);
    setCurrentView('tracking');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'restaurant':
        return selectedRestaurant ? (
          <RestaurantDetail
            restaurant={selectedRestaurant}
            onBack={handleBackToHome}
          />
        ) : null;

      case 'tracking':
        return currentOrder ? (
          <OrderTracking
            order={currentOrder}
            onBack={handleBackToHome}
          />
        ) : null;

      default:
        return (
          <>
            <CategoryFilter
              categories={cuisineCategories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {searchQuery ? `Search results for "${searchQuery}"` : 'Restaurants near you'}
                </h2>
                <p className="text-gray-600">
                  {filteredRestaurants.length} restaurants available
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onSelect={handleRestaurantSelect}
                  />
                ))}
              </div>
              
              {filteredRestaurants.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No restaurants found</p>
                  <p className="text-gray-400">Try adjusting your search or filters</p>
                </div>
              )}
            </main>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {(currentView === 'home' || currentView === 'restaurant') && (
        <Header
          onCartClick={() => setIsCartOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      )}
      
      {renderContent()}
      
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;