'use client'

import Input from '@/components/shared/Input'
import Image from 'next/image'
import React, { useState } from 'react'

interface ShippingDetails {
  email: string
  phone: string
  fullName: string
  address: string
  city: string
  postalCode: string
}

function Checkout() {
  const [formData, setFormData] = useState<ShippingDetails>({
    email: '',
    phone: '',
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
  })

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard')

  // Mock cart item price and quantity calculations
  const items = [0, 1, 3]
  const itemPrice = 20000
  const quantityPerItem = 2
  const subtotal = items.length * itemPrice * quantityPerItem
  const shippingCost = shippingMethod === 'express' ? 5000 : 2500
  const total = subtotal + shippingCost

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Order Submitted:', { formData, shippingMethod, total })
    alert('Order placed successfully!')
  }

  return (
    <div className='max-w-7xl mx-auto p-6 md:p-10'>
      {/* Back Navigation Button */}
      <div className="cursor-pointer inline-block hover:opacity-70 transition-opacity">
        <svg width="61" height="14" viewBox="0 0 61 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M60.25 6.75H0.75M6.75 12.75L0.75 6.75L6.75 0.75" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col lg:flex-row gap-12 mt-10'>
        {/* Left Column: Delivery & Shipping Forms */}
        <div className="flex-1 lg:max-w-[520px]">
          <h1 className='text-2xl font-extrabold tracking-tight'>CHECKOUT</h1>
          
          {/* Contact Info Section */}
          <div className="mt-8">
            <h2 className="font-bold mb-4 text-sm tracking-wide text-gray-900 uppercase">Contact Info</h2>
            <div className="flex flex-col gap-4">
              <Input 
                label="Email Address" 
                type="email" 
                name="email"
                placeholder="you@example.com" 
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <Input 
                label="Phone Number" 
                type="tel" 
                name="phone"
                placeholder="e.g., +234 80 1234 5678" 
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          {/* Shipping Address Section */}
          <div className="mt-8">
            <h2 className="font-bold mb-4 text-sm tracking-wide text-gray-900 uppercase">Shipping Address</h2>
            <div className="flex flex-col gap-4">
              <Input 
                label="Full Name" 
                type="text" 
                name="fullName"
                placeholder="John Doe" 
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
              <Input 
                label="Street Address" 
                type="text" 
                name="address"
                placeholder="123 Luxury Way" 
                value={formData.address}
                onChange={handleInputChange}
                required
              />
              <div className="flex gap-4">
                <Input 
                  label="City" 
                  type="text" 
                  name="city"
                  placeholder="Lagos" 
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <Input 
                  label="Postal Code" 
                  type="text" 
                  name="postalCode"
                  placeholder="100001" 
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Shipping Method Section */}
          <div className="mt-8">
            <h2 className="font-bold mb-4 text-sm tracking-wide text-gray-900 uppercase">Shipping Method</h2>
            <div className="flex flex-col gap-3">
              <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${shippingMethod === 'standard' ? 'border-black bg-gray-50' : 'border-[#D9D9D9]'}`}>
                <div className="flex items-center gap-3">
                  <input 
                    type="radio" 
                    name="shipping" 
                    checked={shippingMethod === 'standard'} 
                    onChange={() => setShippingMethod('standard')}
                    className="accent-black h-4 w-4"
                  />
                  <div>
                    <p className="text-sm font-semibold">Standard Shipping</p>
                    <p className="text-xs text-gray-500">3-5 business days</p>
                  </div>
                </div>
                <span className="text-sm font-semibold">₦ 2,500</span>
              </label>

              <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${shippingMethod === 'express' ? 'border-black bg-gray-50' : 'border-[#D9D9D9]'}`}>
                <div className="flex items-center gap-3">
                  <input 
                    type="radio" 
                    name="shipping" 
                    checked={shippingMethod === 'express'} 
                    onChange={() => setShippingMethod('express')}
                    className="accent-black h-4 w-4"
                  />
                  <div>
                    <p className="text-sm font-semibold">Express Delivery</p>
                    <p className="text-xs text-gray-500">1-2 business days</p>
                  </div>
                </div>
                <span className="text-sm font-semibold">₦ 5,000</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Cart Items */}
        <div className="flex-1 lg:max-w-[440px] bg-gray-50 p-6 rounded-xl border border-gray-100 self-start">
          <h2 className="font-bold mb-6 text-sm tracking-wide text-gray-900 uppercase">Your Order</h2>
          
          {/* Scrollable Cart Items */}
          <div className="flex flex-col gap-6 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
            {items.map((cartKey) => (
              <div key={cartKey} className="flex gap-4 text-black pb-4 border-b border-gray-200 last:border-none last:pb-0">
                <div className="flex-[1] relative min-w-[80px] h-[100px] bg-[#dfdede68] rounded-md overflow-hidden">
                  <Image 
                    src="/images/c-4.png" 
                    alt="Abstract Print Shirt Adire" 
                    className='object-contain p-1' 
                    fill 
                  />
                </div>
                <div className="flex-[2.5] flex flex-col justify-between">
                  <div>
                    <h3 className='text-xs capitalize font-semibold line-clamp-2 text-gray-800'>
                      Abstract Print Shirt Adire / Batik
                    </h3>
                    <p className="text-[11px] text-[#969696] mt-1">Unisex</p>
                  </div>
                  <div className="flex justify-between items-end mt-2">
                    <span className="text-xs font-bold text-gray-900">₦ 20,000</span>
                    <span className="text-xs text-gray-500 font-medium">Qty: 2</span>
                  </div>
                </div>
                <div className="flex-none">
                  <button type="button" className='underline text-xs text-gray-500 hover:text-black transition-colors'>
                    Change
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Breakdown */}
          <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span className="font-medium text-gray-900">₦ {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span className="font-medium text-gray-900">₦ {shippingCost.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t border-dashed border-gray-200">
              <span>Total</span>
              <span>₦ {total.toLocaleString()}</span>
            </div>
          </div>

          {/* Checkout Submit CTA */}
          <button 
            type="submit" 
            className="w-full mt-6 h-[50px] bg-black text-white hover:bg-gray-900 font-semibold text-sm transition-colors rounded-md tracking-wider uppercase"
          >
            Place Order • ₦ {total.toLocaleString()}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Checkout