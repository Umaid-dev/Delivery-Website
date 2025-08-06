import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Clock, MapPin } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ order, onBack }) => {
  const [currentStatus, setCurrentStatus] = useState<Order['status']>(order.status);

  useEffect(() => {
    // Simulate order status updates
    const statusProgression: Order['status'][] = ['preparing', 'on-way', 'delivered'];
    const currentIndex = statusProgression.indexOf(currentStatus);
    
    if (currentIndex < statusProgression.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatus(statusProgression[currentIndex + 1]);
      }, 10000); // Update every 10 seconds for demo

      return () => clearTimeout(timer);
    }
  }, [currentStatus]);

  const getStatusInfo = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return {
          title: 'Preparing your order',
          description: 'The restaurant is preparing your delicious meal',
          icon: <Clock className="h-6 w-6" />,
          color: 'text-orange-500',
        };
      case 'on-way':
        return {
          title: 'On the way',
          description: 'Your order is on its way to you',
          icon: <MapPin className="h-6 w-6" />,
          color: 'text-blue-500',
        };
      case 'delivered':
        return {
          title: 'Delivered',
          description: 'Your order has been delivered. Enjoy!',
          icon: <CheckCircle className="h-6 w-6" />,
          color: 'text-emerald-500',
        };
    }
  };

  const statusInfo = getStatusInfo(currentStatus);
  const steps = ['preparing', 'on-way', 'delivered'];
  const currentStepIndex = steps.indexOf(currentStatus);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-semibold">Track Your Order</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Status Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className={`${statusInfo.color}`}>
              {statusInfo.icon}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{statusInfo.title}</h2>
              <p className="text-gray-600">{statusInfo.description}</p>
            </div>
          </div>
          
          <div className="text-sm text-gray-500 mb-4">
            Order #{order.id} • Estimated delivery: {order.estimatedDelivery}
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step} className="flex-1 flex items-center">
                  <div
                    className={`w-3 h-3 rounded-full transition-colors ${
                      isCompleted
                        ? 'bg-emerald-500'
                        : 'bg-gray-300'
                    }`}
                  />
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 transition-colors ${
                        index < currentStepIndex
                          ? 'bg-emerald-500'
                          : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="flex justify-between text-sm text-gray-600">
            <span>Preparing</span>
            <span>On the way</span>
            <span>Delivered</span>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Order Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="font-medium">Restaurant</span>
              <span>{order.restaurantName}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Time</span>
              <span>{order.orderTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Items</span>
              <span>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</span>
            </div>
          </div>
          
          <div className="border-t mt-4 pt-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery fee</span>
                <span>${order.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;