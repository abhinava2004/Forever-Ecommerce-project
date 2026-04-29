import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const Profile = () => {
  const { user, logout, favourites, removeFromFavourites, products, currency } = useContext(ShopContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setProfileData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || ''
    });

    // Load orders
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    // Filter orders by user
    const userOrders = savedOrders.filter(order => order.userId === user.id);
    setOrders(userOrders);
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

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

  const getFavouriteProducts = () => {
    return products.filter(p => favourites.includes(p._id));
  };

  if (!user) {
    return null;
  }

  return (
    <div className='border-t-2 pt-10 pb-20'>
      <h1 className='text-3xl font-medium mb-8'>My Profile</h1>

      <div className='flex flex-col md:flex-row gap-8'>
        {/* Sidebar Tabs */}
        <div className='md:w-64 flex-shrink-0'>
          <div className='border p-4 space-y-2'>
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-2 text-sm ${
                activeTab === 'profile' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              Profile Information
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-2 text-sm ${
                activeTab === 'orders' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              My Orders
            </button>
            <button
              onClick={() => setActiveTab('favourites')}
              className={`w-full text-left px-4 py-2 text-sm ${
                activeTab === 'favourites' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              My Favourites ({favourites.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`w-full text-left px-4 py-2 text-sm ${
                activeTab === 'history' ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              Order History
            </button>
            <button
              onClick={handleLogout}
              className='w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 mt-4'
            >
              Logout
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className='flex-1'>
          {/* Profile Information Tab */}
          {activeTab === 'profile' && (
            <div className='border p-6'>
              <h2 className='text-xl font-medium mb-6'>Profile Information</h2>
              <div className='space-y-4'>
                <div>
                  <label className='block text-sm font-medium mb-2'>Full Name</label>
                  <input
                    type='text'
                    value={profileData.name}
                    readOnly
                    className='w-full border px-4 py-2 bg-gray-50'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2'>Email</label>
                  <input
                    type='email'
                    value={profileData.email}
                    readOnly
                    className='w-full border px-4 py-2 bg-gray-50'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2'>Phone</label>
                  <input
                    type='tel'
                    value={profileData.phone}
                    readOnly
                    className='w-full border px-4 py-2 bg-gray-50'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2'>User ID</label>
                  <input
                    type='text'
                    value={user.id}
                    readOnly
                    className='w-full border px-4 py-2 bg-gray-50 text-sm'
                  />
                </div>
                <p className='text-sm text-gray-500 mt-4'>
                  * Profile information cannot be edited in this demo version
                </p>
              </div>
            </div>
          )}

          {/* My Orders Tab */}
          {activeTab === 'orders' && (
            <div className='space-y-4'>
              <h2 className='text-xl font-medium mb-4'>My Orders</h2>
              {orders.length === 0 ? (
                <div className='border p-8 text-center'>
                  <p className='text-gray-500 mb-4'>No orders yet</p>
                  <Link
                    to='/collection'
                    className='inline-block bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition'
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                orders.map((order, index) => (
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

                    <div className='space-y-3'>
                      {order.items.slice(0, 3).map((item, itemIndex) => (
                        <div key={`${item.itemId}-${item.size}-${itemIndex}`} className='flex gap-3 text-sm'>
                          <img src={item.product.image[0]} alt={item.product.name} className='w-16 h-16 object-cover' />
                          <div className='flex-1'>
                            <p className='font-medium'>{item.product.name}</p>
                            <p className='text-gray-500'>Size: {item.size} × {item.quantity}</p>
                            <p className='font-medium mt-1'>{currency}{(item.product.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <p className='text-sm text-gray-500'>+ {order.items.length - 3} more items</p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* My Favourites Tab */}
          {activeTab === 'favourites' && (
            <div>
              <h2 className='text-xl font-medium mb-4'>My Favourites</h2>
              {favourites.length === 0 ? (
                <div className='border p-8 text-center'>
                  <p className='text-gray-500 mb-4'>No favourites yet</p>
                  <Link
                    to='/collection'
                    className='inline-block bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition'
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                  {getFavouriteProducts().map((product) => (
                    <div key={product._id} className='group relative'>
                      <Link to={`/product/${product._id}`} className='text-gray-700 cursor-pointer block'>
                        <div className='overflow-hidden'>
                          <img
                            className='hover:scale-110 transition ease-in-out duration-300'
                            src={product.image[0]}
                            alt={product.name}
                          />
                        </div>
                        <p className='pt-3 pb-1 text-sm'>{product.name}</p>
                        <p className='text-sm font-medium'>{currency}{product.price}</p>
                      </Link>
                      <button
                        onClick={() => removeFromFavourites(product._id)}
                        className='absolute top-2 right-2 bg-white p-2 rounded-full shadow hover:bg-red-50 transition'
                        title='Remove from favourites'
                      >
                        <svg className='w-4 h-4 text-red-600' fill='currentColor' viewBox='0 0 20 20'>
                          <path fillRule='evenodd' d='M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z' clipRule='evenodd' />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Order History Tab */}
          {activeTab === 'history' && (
            <div className='space-y-4'>
              <h2 className='text-xl font-medium mb-4'>Order History</h2>
              {orders.length === 0 ? (
                <div className='border p-8 text-center'>
                  <p className='text-gray-500 mb-4'>No order history</p>
                  <Link
                    to='/collection'
                    className='inline-block bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition'
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className='border p-6'>
                  <div className='overflow-x-auto'>
                    <table className='w-full text-sm'>
                      <thead>
                        <tr className='border-b'>
                          <th className='text-left py-3 px-4'>Order ID</th>
                          <th className='text-left py-3 px-4'>Date</th>
                          <th className='text-left py-3 px-4'>Items</th>
                          <th className='text-left py-3 px-4'>Total</th>
                          <th className='text-left py-3 px-4'>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order, index) => (
                          <tr key={order.orderId || index} className='border-b'>
                            <td className='py-3 px-4 font-medium'>{order.orderId}</td>
                            <td className='py-3 px-4 text-gray-600'>{formatDate(order.date)}</td>
                            <td className='py-3 px-4'>{order.items.length} items</td>
                            <td className='py-3 px-4 font-medium'>{currency}{order.total.toFixed(2)}</td>
                            <td className='py-3 px-4'>
                              <span className='bg-green-100 text-green-800 px-2 py-1 rounded text-xs'>
                                Completed
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile

