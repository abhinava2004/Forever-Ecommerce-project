import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Login = () => {
  const { login } = useContext(ShopContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(formData.email, formData.password);
    if (result && result.success) {
      if (result.isAdmin) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className='border-t-2 pt-10 pb-20 min-h-[70vh] flex items-center justify-center'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-medium mb-2'>Login</h1>
          <p className='text-gray-600'>Welcome back! Please login to your account.</p>
        </div>

        <form onSubmit={handleSubmit} className='border p-8 space-y-6'>
          <div>
            <label className='block text-sm font-medium mb-2'>Email *</label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              required
              className='w-full border px-4 py-2 focus:outline-none focus:border-black'
              placeholder='Enter your email'
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Password *</label>
            <div className='relative'>
              <input
                type={showPassword ? 'text' : 'password'}
                name='password'
                value={formData.password}
                onChange={handleChange}
                required
                className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                placeholder='Enter your password'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black'
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type='submit'
            className='w-full bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition'
          >
            Login
          </button>

          <div className='text-center text-sm text-gray-600 space-y-2'>
            <p>Don't have an account?{' '}
              <Link to='/signup' className='text-black font-medium hover:underline'>
                Sign Up
              </Link>
            </p>
            <p className='text-xs text-gray-400 mt-4'>
              Admin? Login with: admin@admin.com
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
