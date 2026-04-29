import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify'
import OrderPlacedModal from '../component/OrderPlacedModal'

const PlaceOrder = () => {
  const { cartItems, products, currency, delivery_fee, getTotalCartAmount, getTotalCartItems, setCartItems, user } = useContext(ShopContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'card'
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = getTotalCartAmount();
  const total = subtotal + delivery_fee;
  const totalItems = getTotalCartItems();

  const getCartItemsList = () => {
    const itemsList = [];
    for (const itemId in cartItems) {
      const product = products.find((p) => p._id === itemId);
      if (product) {
        for (const size in cartItems[itemId]) {
          itemsList.push({
            product,
            size,
            quantity: cartItems[itemId][size],
            itemId
          });
        }
      }
    }
    return itemsList;
  };

  const cartItemsList = getCartItemsList();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || 
        !formData.phone || !formData.address || !formData.city || 
        !formData.state || !formData.zipCode || !formData.country) {
      toast.error('Please fill in all shipping details');
      return false;
    }

    if (paymentMethod === 'card') {
      if (!cardDetails.cardNumber || !cardDetails.cardName || 
          !cardDetails.expiryDate || !cardDetails.cvv) {
        toast.error('Please fill in all card details');
        return false;
      }
    }

    return true;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (cartItemsList.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
      return;
    }

    // Simulate order processing
    toast.success('YOUR ORDER PLACED');

    // In a real application, you would send this data to your backend
    const orderData = {
      orderId: `ORD-${Date.now()}`,
      userId: user?.id || 'guest',
      items: cartItemsList,
      shipping: formData,
      payment: paymentMethod === 'cod' ? { method: 'Cash on Delivery' } : { method: 'Card', ...cardDetails },
      subtotal,
      delivery_fee,
      total,
      date: new Date().toISOString()
    };

    // Save order to localStorage (in real app, send to backend)
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    setCartItems({});
    localStorage.removeItem('cartItems');

    // Show order placed popup immediately
    setOrderId(orderData.orderId);
    setShowOrderModal(true);
    console.log('Order placed! Showing modal...', orderData.orderId);
  };

  if (cartItemsList.length === 0) {
    return (
      <div className='border-t-2 pt-10 min-h-[60vh] flex flex-col items-center justify-center'>
        <div className='text-center'>
          <h2 className='text-2xl font-medium mb-2'>Your cart is empty</h2>
          <p className='text-gray-500 mb-6'>Add some items to your cart to place an order</p>
          <button 
            onClick={() => navigate('/collection')}
            className='bg-black text-white px-8 py-3 text-sm hover:bg-gray-800 transition'
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='border-t-2 pt-10 pb-20'>
      <h1 className='text-3xl font-medium mb-8'>Checkout</h1>
      
      <form onSubmit={handlePlaceOrder} className='flex flex-col lg:flex-row gap-8'>
        {/* Left Column - Forms */}
        <div className='flex-1 space-y-8'>
          {/* Shipping Information */}
          <div className='border p-6'>
            <h2 className='text-xl font-medium mb-4'>Shipping Information</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium mb-1'>First Name *</label>
                <input
                  type='text'
                  name='firstName'
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Last Name *</label>
                <input
                  type='text'
                  name='lastName'
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Email *</label>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Phone *</label>
                <input
                  type='tel'
                  name='phone'
                  value={formData.phone}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div className='md:col-span-2'>
                <label className='block text-sm font-medium mb-1'>Address *</label>
                <input
                  type='text'
                  name='address'
                  value={formData.address}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>City *</label>
                <input
                  type='text'
                  name='city'
                  value={formData.city}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>State *</label>
                <input
                  type='text'
                  name='state'
                  value={formData.state}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Zip Code *</label>
                <input
                  type='text'
                  name='zipCode'
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Country *</label>
                <input
                  type='text'
                  name='country'
                  value={formData.country}
                  onChange={handleInputChange}
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className='border p-6'>
            <h2 className='text-xl font-medium mb-4'>Payment Method</h2>
            <div className='space-y-4'>
              <label className='flex items-center gap-3 cursor-pointer border p-4 hover:bg-gray-50'>
                <input
                  type='radio'
                  name='paymentMethod'
                  value='cod'
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className='w-4 h-4'
                />
                <div className='flex-1'>
                  <p className='font-medium'>Cash on Delivery</p>
                  <p className='text-sm text-gray-500'>Pay when you receive your order</p>
                </div>
              </label>
              
              <label className='flex items-center gap-3 cursor-pointer border p-4 hover:bg-gray-50'>
                <input
                  type='radio'
                  name='paymentMethod'
                  value='card'
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className='w-4 h-4'
                />
                <div className='flex-1'>
                  <p className='font-medium'>Credit/Debit Card</p>
                  <p className='text-sm text-gray-500'>Pay securely with your card</p>
                </div>
                <div className='flex gap-2'>
                  <img src={assets.stripe_logo} alt='Stripe' className='h-6' />
                  <img src={assets.razorpay_logo} alt='Razorpay' className='h-6' />
                </div>
              </label>
            </div>

            {/* Card Details */}
            {paymentMethod === 'card' && (
              <div className='mt-6 space-y-4 border-t pt-4'>
                <div>
                  <label className='block text-sm font-medium mb-1'>Card Number *</label>
                  <input
                    type='text'
                    name='cardNumber'
                    value={cardDetails.cardNumber}
                    onChange={handleCardInputChange}
                    placeholder='1234 5678 9012 3456'
                    maxLength='19'
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                    required={paymentMethod === 'card'}
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-1'>Cardholder Name *</label>
                  <input
                    type='text'
                    name='cardName'
                    value={cardDetails.cardName}
                    onChange={handleCardInputChange}
                    placeholder='John Doe'
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                    required={paymentMethod === 'card'}
                  />
                </div>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-medium mb-1'>Expiry Date *</label>
                    <input
                      type='text'
                      name='expiryDate'
                      value={cardDetails.expiryDate}
                      onChange={handleCardInputChange}
                      placeholder='MM/YY'
                      maxLength='5'
                      className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                      required={paymentMethod === 'card'}
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium mb-1'>CVV *</label>
                    <input
                      type='text'
                      name='cvv'
                      value={cardDetails.cvv}
                      onChange={handleCardInputChange}
                      placeholder='123'
                      maxLength='4'
                      className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                      required={paymentMethod === 'card'}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div className='lg:w-96 w-full'>
          <div className='border p-6 sticky top-20'>
            <h2 className='text-xl font-medium mb-4'>Order Summary</h2>
            
            <div className='space-y-3 mb-4 max-h-64 overflow-y-auto'>
              {cartItemsList.map((item, index) => (
                <div key={`${item.itemId}-${item.size}-${index}`} className='flex gap-3 text-sm'>
                  <img src={item.product.image[0]} alt={item.product.name} className='w-16 h-16 object-cover' />
                  <div className='flex-1'>
                    <p className='font-medium'>{item.product.name}</p>
                    <p className='text-gray-500'>Size: {item.size} × {item.quantity}</p>
                    <p className='font-medium mt-1'>{currency}{(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <hr className='my-4' />
            
            <div className='flex flex-col gap-3 mb-4'>
              <div className='flex justify-between text-gray-600'>
                <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                <span>{currency}{subtotal.toFixed(2)}</span>
              </div>
              <div className='flex justify-between text-gray-600'>
                <span>Delivery Fee</span>
                <span>{currency}{delivery_fee.toFixed(2)}</span>
              </div>
              <hr className='my-2' />
              <div className='flex justify-between text-lg font-medium'>
                <span>Total</span>
                <span>{currency}{total.toFixed(2)}</span>
              </div>
            </div>
            
            <button
              type='submit'
              className='w-full bg-black text-white text-center py-3 text-sm hover:bg-gray-800 transition mb-3'
            >
              Place Order
            </button>
            
            <button
              type='button'
              onClick={() => navigate('/cart')}
              className='w-full border border-black text-center py-3 text-sm hover:bg-gray-100 transition'
            >
              Back to Cart
            </button>
          </div>
        </div>
      </form>
      
      <OrderPlacedModal 
        isOpen={showOrderModal} 
        onClose={() => setShowOrderModal(false)} 
        orderId={orderId}
      />
    </div>
  )
}

export default PlaceOrder
