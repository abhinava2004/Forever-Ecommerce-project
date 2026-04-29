import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'

const Cart = () => {
  const { cartItems, products, currency, delivery_fee, removeFromCart, updateCartItemCount, getTotalCartAmount, getTotalCartItems } = useContext(ShopContext);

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
  const subtotal = getTotalCartAmount();
  const total = subtotal + delivery_fee;
  const totalItems = getTotalCartItems();

  if (cartItemsList.length === 0) {
    return (
      <div className='border-t-2 pt-10 min-h-[60vh] flex flex-col items-center justify-center'>
        <div className='text-center'>
          <img src={assets.cart_icon} alt="Empty Cart" className='w-24 mx-auto opacity-50 mb-4' />
          <h2 className='text-2xl font-medium mb-2'>Your cart is empty</h2>
          <p className='text-gray-500 mb-6'>Add some items to your cart to continue shopping</p>
          <Link to='/collection' className='bg-black text-white px-8 py-3 inline-block text-sm hover:bg-gray-800 transition'>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='border-t-2 pt-10 pb-20'>
      <h1 className='text-3xl font-medium mb-8'>Shopping Cart</h1>
      
      <div className='flex flex-col lg:flex-row gap-8'>
        {/* Cart Items */}
        <div className='flex-1'>
          <div className='flex flex-col gap-4'>
            {cartItemsList.map((item, index) => (
              <div key={`${item.itemId}-${item.size}-${index}`} className='flex gap-4 border-b pb-4'>
                <div className='w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0'>
                  <img src={item.product.image[0]} alt={item.product.name} className='w-full h-full object-cover' />
                </div>
                
                <div className='flex-1 flex flex-col justify-between'>
                  <div>
                    <h3 className='font-medium text-lg'>{item.product.name}</h3>
                    <p className='text-gray-500 text-sm'>Size: {item.size}</p>
                    <p className='text-lg font-medium mt-1'>{currency}{item.product.price}</p>
                  </div>
                  
                  <div className='flex items-center gap-4 mt-2'>
                    <div className='flex items-center gap-2 border'>
                      <button 
                        onClick={() => updateCartItemCount(item.itemId, item.size, item.quantity - 1)}
                        className='px-3 py-1 hover:bg-gray-100'
                      >
                        -
                      </button>
                      <span className='px-4 py-1'>{item.quantity}</span>
                      <button 
                        onClick={() => updateCartItemCount(item.itemId, item.size, item.quantity + 1)}
                        className='px-3 py-1 hover:bg-gray-100'
                      >
                        +
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.itemId, item.size)}
                      className='flex items-center gap-1 text-red-600 hover:text-red-800 text-sm'
                    >
                      <img src={assets.bin_icon} alt="Remove" className='w-4' />
                      Remove
                    </button>
                  </div>
                </div>
                
                <div className='text-right'>
                  <p className='font-medium text-lg'>{currency}{(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className='lg:w-96 w-full'>
          <div className='border p-6 sticky top-20'>
            <h2 className='text-xl font-medium mb-4'>Order Summary</h2>
            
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
            
            <Link 
              to='/place-order'
              className='block w-full bg-black text-white text-center py-3 text-sm hover:bg-gray-800 transition mb-3'
            >
              Proceed to Checkout
            </Link>
            
            <Link 
              to='/collection'
              className='block w-full border border-black text-center py-3 text-sm hover:bg-gray-100 transition'
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
