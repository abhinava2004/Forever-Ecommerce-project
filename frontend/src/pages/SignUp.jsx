import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const SignUp = () => {
  const { signup } = useContext(ShopContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    if (signup(formData.email, formData.password, formData.name, formData.phone)) {
      navigate('/');
    }
  };

  return (
    <div className='border-t-2 pt-10 pb-20 min-h-[70vh] flex items-center justify-center'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-medium mb-2'>Sign Up</h1>
          <p className='text-gray-600'>Create a new account to get started.</p>
        </div>

        <form onSubmit={handleSubmit} className='border p-8 space-y-6'>
          <div>
            <label className='block text-sm font-medium mb-2'>Full Name *</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              required
              className='w-full border px-4 py-2 focus:outline-none focus:border-black'
              placeholder='Enter your full name'
            />
          </div>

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
            <label className='block text-sm font-medium mb-2'>Phone *</label>
            <input
              type='tel'
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              required
              className='w-full border px-4 py-2 focus:outline-none focus:border-black'
              placeholder='Enter your phone number'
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
                minLength={6}
                className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                placeholder='Enter your password (min 6 characters)'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black text-sm'
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Confirm Password *</label>
            <div className='relative'>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name='confirmPassword'
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className='w-full border px-4 py-2 focus:outline-none focus:border-black'
                placeholder='Confirm your password'
              />
              <button
                type='button'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black text-sm'
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type='submit'
            className='w-full bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition'
          >
            Sign Up
          </button>

          <div className='text-center text-sm text-gray-600'>
            <p>Already have an account?{' '}
              <Link to='/login' className='text-black font-medium hover:underline'>
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SignUp







