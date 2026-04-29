import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    workEmail: '',
    phone: '',
    employeeType: 'solo' // 'solo' or 'team'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <div className='min-h-screen py-12'>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'>
        {/* Left Section - Form */}
        <div className='bg-white p-8 lg:p-12'>
          <h1 className='text-4xl lg:text-5xl font-bold mb-4'>Chat to our team</h1>
          <p className='text-gray-600 mb-8 text-sm lg:text-base'>
            Need help with something? Want a demo? Get in touch with our friendly team and we'll get in touch within 2 hours.
          </p>

          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* First Name and Last Name */}
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <input
                  type='text'
                  name='firstName'
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder='First name'
                  className='w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black'
                />
              </div>
              <div>
                <input
                  type='text'
                  name='lastName'
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder='Last name'
                  className='w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black'
                />
              </div>
            </div>

            {/* Job Title */}
            <div>
              <input
                type='text'
                name='jobTitle'
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder='Job title'
                className='w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black'
              />
            </div>

            {/* Work Email */}
            <div>
              <input
                type='email'
                name='workEmail'
                value={formData.workEmail}
                onChange={handleChange}
                placeholder='Work email'
                className='w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black'
              />
            </div>

            {/* Phone Number */}
            <div className='relative'>
              <div className='flex items-center border border-gray-300'>
                <div className='px-3 py-3 border-r border-gray-300 flex items-center gap-2'>
                  <span className='text-lg'>🇺🇸</span>
                  <span className='text-sm text-gray-600'>US</span>
                  <svg className='w-4 h-4 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                  </svg>
                </div>
                <input
                  type='tel'
                  name='phone'
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder='+1 (555) 000-0000'
                  className='flex-1 px-4 py-3 focus:outline-none focus:border-black'
                />
              </div>
            </div>

            {/* Number of Employees */}
            <div>
              <h3 className='text-sm font-medium mb-4'>Number of employees</h3>
              <div className='space-y-3'>
                {/* Solo Creator Option */}
                <label
                  className={`flex items-start p-4 border-2 cursor-pointer transition ${
                    formData.employeeType === 'solo' 
                      ? 'border-black' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type='radio'
                    name='employeeType'
                    value='solo'
                    checked={formData.employeeType === 'solo'}
                    onChange={handleChange}
                    className='sr-only'
                  />
                  <div className='flex items-start gap-3 flex-1'>
                    <div className='mt-1'>
                      <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                      </svg>
                    </div>
                    <div className='flex-1'>
                      <p className='font-medium'>I'm a solo creator</p>
                      <p className='text-sm text-gray-600 mt-1'>I need to set up an account for myself.</p>
                    </div>
                  </div>
                </label>

                {/* Team Option */}
                <label
                  className={`flex items-start p-4 border-2 cursor-pointer transition ${
                    formData.employeeType === 'team' 
                      ? 'border-black' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type='radio'
                    name='employeeType'
                    value='team'
                    checked={formData.employeeType === 'team'}
                    onChange={handleChange}
                    className='sr-only'
                  />
                  <div className='flex items-start gap-3 flex-1'>
                    <div className='mt-1'>
                      <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' />
                      </svg>
                    </div>
                    <div className='flex-1'>
                      <p className='font-medium'>I'm part of a team</p>
                      <p className='text-sm text-gray-600 mt-1'>I need to set up an account for a team.</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full bg-blue-900 text-white py-4 text-base font-medium hover:bg-blue-800 transition'
            >
              Get in touch
            </button>
          </form>
        </div>

        {/* Right Section - Image with Testimonial */}
        <div className='relative hidden lg:block'>
          <div className='relative h-full min-h-[600px] bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800'>
            {/* Grid Pattern Overlay */}
            <div 
              className='absolute inset-0 opacity-20'
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}
            />
            
            {/* Testimonial Content */}
            <div className='absolute bottom-0 left-0 right-0 p-8 lg:p-12 text-white'>
              <p className='text-lg lg:text-xl leading-relaxed mb-6'>
                "Untitled's software helps us manage cash flow, financial reporting and payroll with ease. It's a great solution for startups looking for an efficient way to manage their finances all-in-one."
              </p>
              <div>
                <p className='font-medium text-lg'>Maya Rothwell</p>
                <p className='text-sm text-gray-200'>Founder & CEO</p>
              </div>
            </div>

            {/* Optional: You can add an image here if you have one */}
            {/* <img 
              src={assets.contact_img} 
              alt='Contact' 
              className='absolute inset-0 w-full h-full object-cover opacity-50'
            /> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
