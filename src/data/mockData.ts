import { Restaurant } from '../types';

export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Bella Italia',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    cuisine: 'Italian',
    rating: 4.5,
    deliveryTime: '25-40 min',
    deliveryFee: 2.99,
    minimumOrder: 15,
    description: 'Authentic Italian cuisine with fresh ingredients',
    isOpen: true,
    menu: [
      {
        id: '1',
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, basil, tomato sauce',
        price: 14.99,
        image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Pizza',
        isPopular: true,
      },
      {
        id: '2',
        name: 'Spaghetti Carbonara',
        description: 'Creamy pasta with pancetta and parmesan',
        price: 16.99,
        image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Pasta',
      },
      {
        id: '3',
        name: 'Caesar Salad',
        description: 'Crisp romaine lettuce with homemade dressing',
        price: 11.99,
        image: 'https://images.pexels.com/photos/434258/pexels-photo-434258.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Salads',
      }
    ]
  },
  {
    id: '2',
    name: 'Dragon Palace',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    cuisine: 'Chinese',
    rating: 4.3,
    deliveryTime: '30-45 min',
    deliveryFee: 3.49,
    minimumOrder: 20,
    description: 'Traditional Chinese dishes with modern flair',
    isOpen: true,
    menu: [
      {
        id: '4',
        name: 'Sweet & Sour Chicken',
        description: 'Crispy chicken with colorful vegetables',
        price: 15.99,
        image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Main Course',
        isPopular: true,
      },
      {
        id: '5',
        name: 'Beef Lo Mein',
        description: 'Stir-fried noodles with tender beef',
        price: 14.99,
        image: 'https://images.pexels.com/photos/6544377/pexels-photo-6544377.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Noodles',
      }
    ]
  },
  {
    id: '3',
    name: 'Burger Junction',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
    cuisine: 'American',
    rating: 4.2,
    deliveryTime: '20-35 min',
    deliveryFee: 1.99,
    minimumOrder: 12,
    description: 'Gourmet burgers and classic American comfort food',
    isOpen: true,
    menu: [
      {
        id: '6',
        name: 'Classic Cheeseburger',
        description: 'Beef patty with cheese, lettuce, tomato',
        price: 12.99,
        image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Burgers',
        isPopular: true,
      },
      {
        id: '7',
        name: 'Crispy Chicken Wings',
        description: 'Buffalo-style wings with ranch dip',
        price: 10.99,
        image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Appetizers',
      }
    ]
  },
  {
    id: '4',
    name: 'Sushi Zen',
    image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=800',
    cuisine: 'Japanese',
    rating: 4.7,
    deliveryTime: '35-50 min',
    deliveryFee: 4.99,
    minimumOrder: 25,
    description: 'Fresh sushi and authentic Japanese cuisine',
    isOpen: true,
    menu: [
      {
        id: '8',
        name: 'Salmon Sashimi',
        description: 'Fresh salmon slices, traditionally prepared',
        price: 18.99,
        image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Sashimi',
        isPopular: true,
      },
      {
        id: '9',
        name: 'California Roll',
        description: 'Crab, avocado, cucumber with sesame seeds',
        price: 13.99,
        image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Sushi Rolls',
      }
    ]
  }
];

export const cuisineCategories = [
  { name: 'All', icon: '🍽️' },
  { name: 'Italian', icon: '🍕' },
  { name: 'Chinese', icon: '🥡' },
  { name: 'American', icon: '🍔' },
  { name: 'Japanese', icon: '🍣' },
  { name: 'Mexican', icon: '🌮' },
  { name: 'Indian', icon: '🍛' },
];