import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify'

const AdminPanel = () => {
  const { 
    isAdmin, user, logout, products, currency,
    addProduct, updateProduct, deleteProduct,
    getAllUsers, blockUser, unblockUser, deleteUser
  } = useContext(ShopContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [users, setUsers] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    subCategory: '',
    sizes: [],
    colors: [],
    image: [],
    stock: '',
    bestseller: false
  });

  useEffect(() => {
    if (!isAdmin || !user) {
      navigate('/login');
      return;
    }
    loadUsers();
  }, [isAdmin, user, navigate]);

  const loadUsers = () => {
    const allUsers = getAllUsers();
    setUsers(allUsers);
  };

  const handleProductFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setProductForm(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'sizes' || name === 'colors') {
      // Handle comma-separated values
      const arrayValue = value.split(',').map(item => item.trim()).filter(item => item);
      setProductForm(prev => ({ ...prev, [name]: arrayValue }));
    } else if (name === 'image') {
      // Handle image URLs (comma-separated)
      const imageArray = value.split(',').map(item => item.trim()).filter(item => item);
      setProductForm(prev => ({ ...prev, [name]: imageArray }));
    } else {
      setProductForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      description: '',
      price: '',
      category: '',
      subCategory: '',
      sizes: [],
      colors: [],
      image: [],
      stock: '',
      bestseller: false
    });
    setShowProductModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      category: product.category || '',
      subCategory: product.subCategory || '',
      sizes: product.sizes || [],
      colors: product.colors || [],
      image: product.image || [],
      stock: product.stock || '',
      bestseller: product.bestseller || false
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    
    if (!productForm.name || !productForm.price || !productForm.category) {
      toast.error('Please fill in required fields');
      return;
    }

    const productData = {
      name: productForm.name,
      description: productForm.description,
      price: parseFloat(productForm.price),
      category: productForm.category,
      subCategory: productForm.subCategory,
      sizes: Array.isArray(productForm.sizes) ? productForm.sizes : [],
      colors: Array.isArray(productForm.colors) ? productForm.colors : [],
      image: Array.isArray(productForm.image) && productForm.image.length > 0 
        ? productForm.image 
        : ['https://via.placeholder.com/400'],
      stock: parseInt(productForm.stock) || 0,
      bestseller: productForm.bestseller
    };

    if (editingProduct) {
      updateProduct(editingProduct._id, productData);
    } else {
      addProduct(productData);
    }

    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
    }
  };

  const handleBlockUser = (userId) => {
    if (window.confirm('Are you sure you want to block this user?')) {
      blockUser(userId);
      loadUsers();
    }
  };

  const handleUnblockUser = (userId) => {
    unblockUser(userId);
    loadUsers();
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      deleteUser(userId);
      loadUsers();
    }
  };

  if (!isAdmin || !user) {
    return null;
  }

  return (
    <div className='border-t-2 pt-10 pb-20 min-h-screen'>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h1 className='text-3xl font-medium'>Admin Panel</h1>
          <p className='text-sm text-gray-500 mt-1'>Welcome, {user?.name || 'Admin'}</p>
        </div>
        <button
          onClick={logout}
          className='bg-red-600 text-white px-6 py-2 text-sm hover:bg-red-700 transition'
        >
          Logout
        </button>
      </div>

      {/* Tabs */}
      <div className='flex gap-4 border-b mb-6'>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-6 py-3 text-sm font-medium ${
            activeTab === 'products' 
              ? 'border-b-2 border-black text-black' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          Product Management
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-6 py-3 text-sm font-medium ${
            activeTab === 'users' 
              ? 'border-b-2 border-black text-black' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          User Management
        </button>
      </div>

      {/* Product Management Tab */}
      {activeTab === 'products' && (
        <div>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-xl font-medium'>Products ({products.length})</h2>
            <button
              onClick={handleAddProduct}
              className='bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition'
            >
              + Add New Product
            </button>
          </div>

          <div className='overflow-x-auto'>
            <table className='w-full border'>
              <thead>
                <tr className='bg-gray-100'>
                  <th className='text-left p-4 border'>Image</th>
                  <th className='text-left p-4 border'>Name</th>
                  <th className='text-left p-4 border'>Category</th>
                  <th className='text-left p-4 border'>Price</th>
                  <th className='text-left p-4 border'>Stock</th>
                  <th className='text-left p-4 border'>Sizes</th>
                  <th className='text-left p-4 border'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className='hover:bg-gray-50'>
                    <td className='p-4 border'>
                      <img 
                        src={product.image?.[0] || 'https://via.placeholder.com/50'} 
                        alt={product.name}
                        className='w-16 h-16 object-cover'
                      />
                    </td>
                    <td className='p-4 border font-medium'>{product.name}</td>
                    <td className='p-4 border'>{product.category} / {product.subCategory}</td>
                    <td className='p-4 border'>{currency}{product.price}</td>
                    <td className='p-4 border'>
                      <span className={product.stock <= 0 ? 'text-red-600 font-medium' : ''}>
                        {product.stock || 0}
                      </span>
                    </td>
                    <td className='p-4 border'>
                      {product.sizes?.join(', ') || 'N/A'}
                    </td>
                    <td className='p-4 border'>
                      <div className='flex gap-2'>
                        <button
                          onClick={() => handleEditProduct(product)}
                          className='bg-blue-600 text-white px-3 py-1 text-xs hover:bg-blue-700 transition'
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className='bg-red-600 text-white px-3 py-1 text-xs hover:bg-red-700 transition'
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User Management Tab */}
      {activeTab === 'users' && (
        <div>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-xl font-medium'>Users ({users.length})</h2>
            <button
              onClick={loadUsers}
              className='bg-gray-600 text-white px-6 py-2 text-sm hover:bg-gray-700 transition'
            >
              Refresh
            </button>
          </div>

          <div className='overflow-x-auto'>
            <table className='w-full border'>
              <thead>
                <tr className='bg-gray-100'>
                  <th className='text-left p-4 border'>ID</th>
                  <th className='text-left p-4 border'>Name</th>
                  <th className='text-left p-4 border'>Email</th>
                  <th className='text-left p-4 border'>Phone</th>
                  <th className='text-left p-4 border'>Status</th>
                  <th className='text-left p-4 border'>Created</th>
                  <th className='text-left p-4 border'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((userItem) => (
                  <tr key={userItem.id} className='hover:bg-gray-50'>
                    <td className='p-4 border text-sm'>{userItem.id}</td>
                    <td className='p-4 border font-medium'>{userItem.name}</td>
                    <td className='p-4 border'>{userItem.email}</td>
                    <td className='p-4 border'>{userItem.phone || 'N/A'}</td>
                    <td className='p-4 border'>
                      {userItem.blocked ? (
                        <span className='bg-red-100 text-red-800 px-2 py-1 rounded text-xs'>Blocked</span>
                      ) : (
                        <span className='bg-green-100 text-green-800 px-2 py-1 rounded text-xs'>Active</span>
                      )}
                    </td>
                    <td className='p-4 border text-sm'>
                      {new Date(userItem.createdAt).toLocaleDateString()}
                    </td>
                    <td className='p-4 border'>
                      <div className='flex gap-2'>
                        {userItem.blocked ? (
                          <button
                            onClick={() => handleUnblockUser(userItem.id)}
                            className='bg-green-600 text-white px-3 py-1 text-xs hover:bg-green-700 transition'
                          >
                            Unblock
                          </button>
                        ) : (
                          <button
                            onClick={() => handleBlockUser(userItem.id)}
                            className='bg-yellow-600 text-white px-3 py-1 text-xs hover:bg-yellow-700 transition'
                          >
                            Block
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteUser(userItem.id)}
                          className='bg-red-600 text-white px-3 py-1 text-xs hover:bg-red-700 transition'
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-medium'>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setShowProductModal(false)}
                className='text-gray-500 hover:text-black text-2xl'
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className='space-y-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium mb-1'>Product Name *</label>
                  <input
                    type='text'
                    name='name'
                    value={productForm.name}
                    onChange={handleProductFormChange}
                    required
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-1'>Price *</label>
                  <input
                    type='number'
                    name='price'
                    value={productForm.price}
                    onChange={handleProductFormChange}
                    required
                    step='0.01'
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  />
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium mb-1'>Description</label>
                <textarea
                  name='description'
                  value={productForm.description}
                  onChange={handleProductFormChange}
                  rows='3'
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                />
              </div>

              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium mb-1'>Category *</label>
                  <input
                    type='text'
                    name='category'
                    value={productForm.category}
                    onChange={handleProductFormChange}
                    required
                    placeholder='e.g., Men, Women, Kids'
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-1'>Sub Category</label>
                  <input
                    type='text'
                    name='subCategory'
                    value={productForm.subCategory}
                    onChange={handleProductFormChange}
                    placeholder='e.g., Topwear, Bottomwear'
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  />
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium mb-1'>Sizes (comma-separated)</label>
                <input
                  type='text'
                  name='sizes'
                  value={Array.isArray(productForm.sizes) ? productForm.sizes.join(', ') : productForm.sizes}
                  onChange={handleProductFormChange}
                  placeholder='e.g., S, M, L, XL'
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                />
              </div>

              <div>
                <label className='block text-sm font-medium mb-1'>Colors (comma-separated)</label>
                <input
                  type='text'
                  name='colors'
                  value={Array.isArray(productForm.colors) ? productForm.colors.join(', ') : productForm.colors}
                  onChange={handleProductFormChange}
                  placeholder='e.g., Red, Blue, Black'
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                />
              </div>

              <div>
                <label className='block text-sm font-medium mb-1'>Image URLs (comma-separated)</label>
                <input
                  type='text'
                  name='image'
                  value={Array.isArray(productForm.image) ? productForm.image.join(', ') : productForm.image}
                  onChange={handleProductFormChange}
                  placeholder='https://example.com/image1.jpg, https://example.com/image2.jpg'
                  className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                />
              </div>

              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium mb-1'>Stock Quantity</label>
                  <input
                    type='number'
                    name='stock'
                    value={productForm.stock}
                    onChange={handleProductFormChange}
                    min='0'
                    className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                  />
                </div>
                <div className='flex items-end'>
                  <label className='flex items-center gap-2'>
                    <input
                      type='checkbox'
                      name='bestseller'
                      checked={productForm.bestseller}
                      onChange={handleProductFormChange}
                      className='w-4 h-4'
                    />
                    <span className='text-sm font-medium'>Bestseller</span>
                  </label>
                </div>
              </div>

              <div className='flex gap-4 pt-4'>
                <button
                  type='submit'
                  className='flex-1 bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition'
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
                <button
                  type='button'
                  onClick={() => setShowProductModal(false)}
                  className='flex-1 border border-black text-black py-3 text-sm font-medium hover:bg-gray-100 transition'
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel

