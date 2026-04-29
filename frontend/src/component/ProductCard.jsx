import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify'

const ProductCard = ({ product }) => {
  const { currency, addToCart, addToFavourites, removeFromFavourites, isFavourite } = useContext(ShopContext);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addToCart(product._id, selectedSize);
    setShowSizeModal(false);
    setSelectedSize('');
  };

  const favourite = isFavourite(product._id);

  return (
    <>
      <div className='group relative'>
        <Link to={`/product/${product._id}`} className='text-gray-700 cursor-pointer block'>
          <div className='overflow-hidden relative'>
            <img 
              className='hover:scale-110 transition ease-in-out duration-300' 
              src={product.image[0]} 
              alt={product.name} 
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                if (favourite) {
                  removeFromFavourites(product._id);
                } else {
                  addToFavourites(product._id);
                }
              }}
              className='absolute top-2 right-2 bg-white p-2 rounded-full shadow hover:bg-red-50 transition z-10'
              title={favourite ? 'Remove from favourites' : 'Add to favourites'}
            >
              <svg 
                className={`w-4 h-4 ${favourite ? 'text-red-600 fill-current' : 'text-gray-400'}`} 
                fill={favourite ? 'currentColor' : 'none'} 
                stroke='currentColor' 
                viewBox='0 0 24 24'
              >
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' />
              </svg>
            </button>
          </div>
          <p className='pt-3 pb-1 text-sm'>{product.name}</p>
          <p className='text-sm font-medium'>{currency}{product.price}</p>
        </Link>
      </div>

      {/* Size Selection Modal */}
      {showSizeModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50' onClick={() => setShowSizeModal(false)}>
          <div className='bg-white rounded-lg p-6 max-w-sm w-full mx-4' onClick={(e) => e.stopPropagation()}>
            <div className='flex justify-between items-center mb-4'>
              <h3 className='text-lg font-medium'>Select Size</h3>
              <button
                onClick={() => setShowSizeModal(false)}
                className='text-gray-500 hover:text-black'
              >
                ✕
              </button>
            </div>
            
            <div className='mb-4'>
              <img src={product.image[0]} alt={product.name} className='w-24 h-24 object-cover mb-3' />
              <p className='font-medium'>{product.name}</p>
              <p className='text-gray-600 text-sm'>{currency}{product.price}</p>
            </div>

            <div className='mb-4'>
              <p className='text-sm font-medium mb-2'>Size:</p>
              <div className='flex gap-2 flex-wrap'>
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(size)}
                    className={`border py-2 px-4 text-sm ${
                      selectedSize === size 
                        ? 'border-orange-500 bg-orange-50' 
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className='w-full bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed'
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default ProductCard

