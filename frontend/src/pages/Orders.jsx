import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { useContext } from 'react'

const Orders = () => {
  const { currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders).reverse()); // Reverse to show newest first
      } catch (e) {
        console.error('Error loading orders', e);
      }
    }
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (orders.length === 0) {
    return (
      <div className='border-t-2 pt-10 min-h-[60vh] flex flex-col items-center justify-center'>
        <div className='text-center'>
          <h2 className='text-2xl font-medium mb-2'>No orders yet</h2>
          <p className='text-gray-500 mb-6'>Start shopping to see your orders here</p>
          <Link 
            to='/collection'
            className='bg-black text-white px-8 py-3 inline-block text-sm hover:bg-gray-800 transition'
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='border-t-2 pt-10 pb-20'>
      <h1 className='text-3xl font-medium mb-8'>My Orders</h1>
      
      <div className='space-y-6'>
        {orders.map((order, index) => (
          <div key={order.orderId || index} className='border p-6'>
            <div className='flex flex-col md:flex-row md:items-center md:justify-between mb-4 pb-4 border-b'>
              <div>
                <h3 className='text-lg font-medium'>Order #{order.orderId}</h3>
                <p className='text-sm text-gray-500 mt-1'>{formatDate(order.date)}</p>
              </div>
              <div className='mt-2 md:mt-0 text-right'>
                <p className='text-lg font-medium'>{currency}{order.total.toFixed(2)}</p>
                <p className='text-sm text-gray-500'>
                  {order.payment.method === 'Cash on Delivery' ? 'Cash on Delivery' : 'Paid by Card'}
                </p>
              </div>
            </div>

            <div className='mb-4'>
              <h4 className='font-medium mb-2'>Shipping Address</h4>
              <p className='text-sm text-gray-600'>
                {order.shipping.firstName} {order.shipping.lastName}
              </p>
              <p className='text-sm text-gray-600'>
                {order.shipping.address}, {order.shipping.city}, {order.shipping.state} {order.shipping.zipCode}
              </p>
              <p className='text-sm text-gray-600'>{order.shipping.country}</p>
              <p className='text-sm text-gray-600 mt-1'>
                Phone: {order.shipping.phone} | Email: {order.shipping.email}
              </p>
            </div>

            <div className='mb-4'>
              <h4 className='font-medium mb-3'>Order Items</h4>
              <div className='space-y-3'>
                {order.items.map((item, itemIndex) => (
                  <div key={`${item.itemId}-${item.size}-${itemIndex}`} className='flex gap-4'>
                    <img 
                      src={item.product.image[0]} 
                      alt={item.product.name} 
                      className='w-20 h-20 object-cover'
                    />
                    <div className='flex-1'>
                      <p className='font-medium'>{item.product.name}</p>
                      <p className='text-sm text-gray-500'>Size: {item.size}</p>
                      <p className='text-sm text-gray-500'>Quantity: {item.quantity}</p>
                      <p className='font-medium mt-1'>{currency}{(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='flex justify-between items-center pt-4 border-t'>
              <div className='text-sm text-gray-600'>
                <p>Subtotal: {currency}{order.subtotal.toFixed(2)}</p>
                <p>Delivery Fee: {currency}{order.delivery_fee.toFixed(2)}</p>
              </div>
              <div className='text-right'>
                <p className='text-lg font-medium'>Total: {currency}{order.total.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
