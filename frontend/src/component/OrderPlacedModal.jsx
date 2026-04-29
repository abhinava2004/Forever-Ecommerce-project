import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const OrderPlacedModal = ({ isOpen, onClose, orderId }) => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log('OrderPlacedModal isOpen:', isOpen);
    if (isOpen) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleViewOrders = () => {
    onClose();
    navigate('/orders');
  };

  const handleContinueShopping = () => {
    onClose();
    navigate('/collection');
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      // Only close if clicking the backdrop, not the modal content
      // onClose();
    }
  };

  if (!isOpen) return null;

  const modalContent = (
    <div 
      className='fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center'
      onClick={handleBackdropClick}
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0,
        zIndex: 99999
      }}
    >
      <div 
        className='bg-white rounded-lg p-8 max-w-md w-full mx-4 relative shadow-2xl'
        onClick={(e) => e.stopPropagation()}
        style={{ zIndex: 100000 }}
      >
        <button
          onClick={onClose}
          className='absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none w-8 h-8 flex items-center justify-center'
          aria-label='Close'
        >
          ×
        </button>
        <div className='text-center'>
          <div className='w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
            <svg className='w-12 h-12 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
            </svg>
          </div>
          <h2 className='text-3xl font-bold mb-2' style={{ fontSize: '2rem', fontWeight: 'bold' }}>YOUR ORDER PLACED</h2>
          <p className='text-gray-600 mb-1'>Your order has been successfully placed.</p>
          {orderId && (
            <p className='text-sm text-gray-500 mb-6'>Order ID: {orderId}</p>
          )}
          
          <div className='flex gap-3 mt-6'>
            <button
              onClick={handleViewOrders}
              className='flex-1 bg-black text-white py-3 px-4 text-sm hover:bg-gray-800 transition'
            >
              View Orders
            </button>
            <button
              onClick={handleContinueShopping}
              className='flex-1 border border-black text-black py-3 px-4 text-sm hover:bg-gray-100 transition'
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body)
}

export default OrderPlacedModal







