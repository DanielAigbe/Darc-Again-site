import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, Lock, Shield, CreditCard, 
  Building2, Smartphone, CheckCircle, Package, Globe,
  MessageCircle, AlertCircle
} from 'lucide-react';
import Navbar from '../components/darc/Navbar';
import Footer from '../components/darc/Footer';
import { useCart } from '../lib/CartContext';

/**
 * CheckoutPage - Payment/Checkout page for DARĆ AGAIN
 * 
 * Features:
 * - Two-column layout (shipping form + order summary)
 * - Shipping & contact form with Nigeria pre-selected
 * - Multiple payment options (Paystack, Bank Transfer)
 * - Multi-brand order note
 * - Terms & conditions
 * - Thank you page with order confirmation
 * - Dark mode support
 * 
 * Integrates with:
 * - CartContext for cart data and clearing after order
 * - Navbar for cart count display
 */

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, clearCart, cartBrands } = useCart();
  const [checkoutStep, setCheckoutStep] = useState('form'); // 'form' | 'processing' | 'success'
  const [orderNumber, setOrderNumber] = useState('');
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'Nigeria',
    postalCode: '',
    saveAddress: false
  });
  const [paymentMethod, setPaymentMethod] = useState('paystack');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState({});
  const [shippingOption, setShippingOption] = useState('nigeria');

  // Shipping rates
  const shippingRates = {
    nigeria: 2500,
    westAfrica: 7500,
    international: 15000
  };

  useEffect(() => {
    setMounted(true);
    // Redirect to cart if empty
    if (cartItems.length === 0 && mounted) {
      navigate('/cart');
    }
  }, [cartItems, mounted, navigate]);

  if (cartItems.length === 0) {
    return null;
  }

  const shippingCost = shippingRates[shippingOption] || 0;
  const total = subtotal + shippingCost;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State/Region is required';
    if (!termsAccepted) newErrors.terms = 'Please accept the terms and conditions';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setCheckoutStep('processing');

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate order number
    const generatedOrderNumber = `DARC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setOrderNumber(generatedOrderNumber);
    
    // Clear cart
    clearCart();
    
    setCheckoutStep('success');
  };

  // Thank you / Success page
  if (checkoutStep === 'success') {
    return (
      <div className="bg-ivory dark:bg-background min-h-screen">
        <Navbar cartCount={0} />

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pt-32 pb-24 px-4"
        >
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 mx-auto mb-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
            >
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-4xl md:text-5xl text-ink dark:text-foreground mb-4"
            >
              Thank You! ❤️
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-body text-[15px] text-ink/60 dark:text-muted-foreground/70 mb-8 leading-relaxed"
            >
              Thank you for choosing timeless elegance. Your order has been confirmed and is being prepared with care.
            </motion.p>

            {/* Order Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-8 mb-8 text-left"
            >
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-taupe/20 dark:border-border">
                <Package className="w-5 h-5 text-gold" />
                <div>
                  <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/50">Order Number</p>
                  <p className="font-heading text-2xl text-ink dark:text-foreground">{orderNumber}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-gold/70 mt-0.5" />
                  <div>
                    <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/50 mb-1">Estimated Delivery</p>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      {formData.country === 'Nigeria' ? '3-7 business days (Nigeria)' : '7-14 business days (International)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Smartphone className="w-4 h-4 text-gold/70 mt-0.5" />
                  <div>
                    <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/50 mb-1">Tracking</p>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      You'll receive tracking info via email once your order ships
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-gold/70 mt-0.5" />
                  <div>
                    <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/50 mb-1">Questions?</p>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      DM us on WhatsApp/Snapchat <span className="text-gold">@ms.wonu</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-ink dark:bg-foreground text-ivory dark:text-background px-8 py-4 font-body text-[11px] tracking-[0.3em] uppercase hover:bg-ink/85 transition-colors"
              >
                Continue Shopping
              </Link>
              <a
                href="https://wa.me/2348000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-taupe/40 text-ink dark:text-foreground px-8 py-4 font-body text-[11px] tracking-[0.3em] uppercase hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Message Us
              </a>
            </motion.div>
          </div>
        </motion.div>

        <Footer />
      </div>
    );
  }

  // Processing state
  if (checkoutStep === 'processing') {
    return (
      <div className="bg-ivory dark:bg-background min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-taupe/20 border-t-gold rounded-full animate-spin mb-6 mx-auto"></div>
          <p className="font-heading text-xl text-ink dark:text-foreground">Processing your order...</p>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-2">Please don't close this page</p>
        </div>
      </div>
    );
  }

  // Main checkout form
  return (
    <div className="bg-ivory dark:bg-background min-h-screen">
      <Navbar cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />

      <main className="pt-24 pb-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
          <div className="flex items-center gap-2 font-body text-[10px] tracking-widest uppercase">
            <Link to="/cart" className="text-ink/40 hover:text-gold transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" />
              Cart
            </Link>
            <ChevronRight className="w-3 h-3 text-ink/20" />
            <span className="text-gold">Checkout</span>
          </div>
        </div>

        {/* Multi-brand notice */}
        {cartBrands.length > 1 && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
            <div className="bg-gold/10 border border-gold/30 px-4 py-3 flex items-center gap-3">
              <Package className="w-4 h-4 text-gold shrink-0" />
              <p className="font-body text-[11px] text-ink/70 dark:text-muted-foreground/70">
                Your order includes items from: <span className="text-gold font-medium">
                  {cartBrands.map(b => {
                    switch (b) {
                      case 'darc-again': return 'PROWL BAE';
                      case 'be-holier': return 'BE HOLIER';
                      case 'order-again': return 'ORDER AGAIN';
                      default: return b;
                    }
                  }).join(', ')}
                </span>
              </p>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-heading text-3xl md:text-4xl text-ink dark:text-foreground mb-10">
            Checkout
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Column - Forms */}
              <div className="lg:col-span-7 space-y-8">
                {/* Shipping Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 md:p-8"
                >
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-taupe/20 dark:border-border">
                    <div className="w-6 h-6 rounded-full bg-gold text-ink flex items-center justify-center font-body text-[11px] font-bold">1</div>
                    <h2 className="font-heading text-xl text-ink dark:text-foreground">Shipping Address</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.firstName ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="Ms."
                      />
                      {errors.firstName && <p className="text-red-500 text-[10px] mt-1">{errors.firstName}</p>}
                    </div>

                    {/* Last Name */}
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.lastName ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="Wonu"
                      />
                      {errors.lastName && <p className="text-red-500 text-[10px] mt-1">{errors.lastName}</p>}
                    </div>

                    {/* Email */}
                    <div className="md:col-span-2">
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="your@email.com"
                      />
                      {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>}
                    </div>

                    {/* Phone */}
                    <div className="md:col-span-2">
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.phone ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="+234 xxx xxx xxxx"
                      />
                      {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>}
                    </div>

                    {/* Address */}
                    <div className="md:col-span-2">
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.address ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="23 Admiralty Way, Lekki Phase 1"
                      />
                      {errors.address && <p className="text-red-500 text-[10px] mt-1">{errors.address}</p>}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.city ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="Lagos"
                      />
                      {errors.city && <p className="text-red-500 text-[10px] mt-1">{errors.city}</p>}
                    </div>

                    {/* State */}
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        State / Region *
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className={`w-full bg-transparent border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none transition-colors ${
                          errors.state ? 'border-red-500' : 'border-taupe/30 dark:border-border focus:border-gold'
                        }`}
                        placeholder="Lagos State"
                      />
                      {errors.state && <p className="text-red-500 text-[10px] mt-1">{errors.state}</p>}
                    </div>

                    {/* Country */}
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Country
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="Nigeria">Nigeria</option>
                        <option value="Ghana">Ghana</option>
                        <option value="Kenya">Kenya</option>
                        <option value="South Africa">South Africa</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Postal Code */}
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                        placeholder="101241"
                      />
                    </div>
                  </div>

                  {/* Save Address */}
                  <label className="flex items-center gap-3 mt-6 cursor-pointer">
                    <input
                      type="checkbox"
                      name="saveAddress"
                      checked={formData.saveAddress}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 border ${formData.saveAddress ? 'bg-gold border-gold' : 'border-taupe/40'} flex items-center justify-center transition-colors`}>
                      {formData.saveAddress && <CheckCircle className="w-3 h-3 text-ink" />}
                    </div>
                    <span className="font-body text-[12px] text-ink/60 dark:text-muted-foreground">Save this address for future orders</span>
                  </label>
                </motion.div>

                {/* Payment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 md:p-8"
                >
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-taupe/20 dark:border-border">
                    <div className="w-6 h-6 rounded-full bg-gold text-ink flex items-center justify-center font-body text-[11px] font-bold">2</div>
                    <h2 className="font-heading text-xl text-ink dark:text-foreground">Payment Method</h2>
                  </div>

                  <div className="space-y-3">
                    {/* Paystack (Recommended) */}
                    <label className={`block p-4 border cursor-pointer transition-colors ${
                      paymentMethod === 'paystack' 
                        ? 'border-gold bg-gold/5 dark:bg-gold/10' 
                        : 'border-taupe/20 dark:border-border hover:border-taupe/40'
                    }`}>
                      <div className="flex items-start gap-4">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="paystack"
                          checked={paymentMethod === 'paystack'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="sr-only"
                        />
                        <div className={`w-4 h-4 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          paymentMethod === 'paystack' ? 'border-gold' : 'border-taupe/40'
                        }`}>
                          {paymentMethod === 'paystack' && (
                            <div className="w-2 h-2 rounded-full bg-gold" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-gold" />
                            <span className="font-body text-[13px] font-medium text-ink dark:text-foreground">Paystack (Recommended)</span>
                            <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[8px] font-body tracking-widest uppercase px-2 py-0.5">Instant</span>
                          </div>
                          <p className="font-body text-[11px] text-ink/50 dark:text-muted-foreground/70 mt-1 ml-6">
                            Cards, Bank Transfer, USSD, Mobile Money
                          </p>
                        </div>
                      </div>
                    </label>

                    {/* Bank Transfer */}
                    <label className={`block p-4 border cursor-pointer transition-colors ${
                      paymentMethod === 'bank' 
                        ? 'border-gold bg-gold/5 dark:bg-gold/10' 
                        : 'border-taupe/20 dark:border-border hover:border-taupe/40'
                    }`}>
                      <div className="flex items-start gap-4">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bank"
                          checked={paymentMethod === 'bank'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="sr-only"
                        />
                        <div className={`w-4 h-4 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          paymentMethod === 'bank' ? 'border-gold' : 'border-taupe/40'
                        }`}>
                          {paymentMethod === 'bank' && (
                            <div className="w-2 h-2 rounded-full bg-gold" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-gold" />
                            <span className="font-body text-[13px] font-medium text-ink dark:text-foreground">Direct Bank Transfer</span>
                          </div>
                          <p className="font-body text-[11px] text-ink/50 dark:text-muted-foreground/70 mt-1 ml-6">
                            Details will be shown after selecting this method
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Bank Transfer Details (shown when selected) */}
                  <AnimatePresence>
                    {paymentMethod === 'bank' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 p-4 bg-taupe/5 dark:bg-muted border border-taupe/20 dark:border-border"
                      >
                        <p className="font-body text-[11px] text-ink/60 dark:text-muted-foreground/70 mb-3">
                          Transfer payment to:
                        </p>
                        <div className="space-y-2 font-body text-[12px]">
                          <p><span className="text-ink/50 dark:text-muted-foreground/50">Bank:</span> <span className="text-ink dark:text-foreground">First Bank of Nigeria</span></p>
                          <p><span className="text-ink/50 dark:text-muted-foreground/50">Account Name:</span> <span className="text-ink dark:text-foreground">DARĆ AGAIN</span></p>
                          <p><span className="text-ink/50 dark:text-muted-foreground/50">Account Number:</span> <span className="text-ink dark:text-foreground font-mono">3045678901</span></p>
                        </div>
                        <p className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50 mt-3">
                          Your order will be confirmed once payment is verified (usually 1-2 hours)
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Secure badges */}
                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-taupe/10 dark:border-border/50">
                    <div className="flex items-center gap-2">
                      <Lock className="w-3 h-3 text-gold/60" />
                      <span className="font-body text-[9px] tracking-wider text-ink/30 dark:text-muted-foreground/50">SSL Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-gold/60" />
                      <span className="font-body text-[9px] tracking-wider text-ink/30 dark:text-muted-foreground/50">Paystack Secured</span>
                    </div>
                  </div>
                </motion.div>

                {/* Terms & Place Order */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-6"
                >
                  {/* Terms */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => {
                        setTermsAccepted(e.target.checked);
                        if (errors.terms) setErrors(prev => ({ ...prev, terms: '' }));
                      }}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 mt-0.5 border flex items-center justify-center shrink-0 transition-colors ${
                      termsAccepted ? 'bg-gold border-gold' : errors.terms ? 'border-red-500' : 'border-taupe/40 dark:border-border'
                    }`}>
                      {termsAccepted && <CheckCircle className="w-3.5 h-3.5 text-ink" />}
                    </div>
                    <span className="font-body text-[12px] text-ink/60 dark:text-muted-foreground/70 leading-relaxed">
                      I agree to the <a href="#" className="text-gold hover:underline">Terms & Conditions</a> and <a href="#" className="text-gold hover:underline">Privacy Policy</a>. I understand that all orders are final sale unless there is a manufacturing defect.
                    </span>
                  </label>
                  {errors.terms && (
                    <div className="flex items-center gap-2 text-red-500">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span className="font-body text-[11px]">{errors.terms}</span>
                    </div>
                  )}

                  {/* Place Order Button */}
                  <button
                    type="submit"
                    className="w-full bg-ink dark:bg-foreground text-ivory dark:text-background py-5 font-body text-[12px] tracking-[0.3em] uppercase hover:bg-ink/85 dark:hover:bg-foreground/85 transition-colors flex items-center justify-center gap-3 group"
                    style={{ boxShadow: '0 0 40px rgba(201,168,76,0.3)' }}
                  >
                    <Lock className="w-4 h-4" />
                    Place Order — ₦{total.toLocaleString()}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {/* DM Note */}
                  <p className="font-body text-[10px] text-center text-ink/30 dark:text-muted-foreground/50 leading-relaxed">
                    Prefer to order via DM? Message us on WhatsApp/Snapchat @ms.wonu after checkout.
                  </p>
                </motion.div>
              </div>

              {/* Right Column - Order Summary */}
              <div className="lg:col-span-5">
                <div className="sticky top-24">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 md:p-8"
                  >
                    <h2 className="font-heading text-xl text-ink dark:text-foreground mb-6 pb-4 border-b border-taupe/20 dark:border-border">
                      Order Summary
                    </h2>

                    {/* Cart Items */}
                    <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">
                      {cartItems.map(item => (
                        <div key={`${item.id}-${item.selectedColor}`} className="flex gap-3">
                          <div className="w-16 h-16 bg-charcoal/10 dark:bg-muted overflow-hidden shrink-0">
                            <img 
                              src={item.image_url} 
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-body text-[11px] text-ink dark:text-foreground line-clamp-1">{item.name}</p>
                            <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">{item.selectedColor}</p>
                            <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-body text-[12px] text-ink dark:text-foreground shrink-0">
                            ₦{(item.price_ngn * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Selection */}
                    <div className="mb-6">
                      <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-ink/60 dark:text-muted-foreground mb-3">
                        Delivery
                      </label>
                      <select
                        value={shippingOption}
                        onChange={(e) => setShippingOption(e.target.value)}
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[12px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="nigeria">Nigeria — ₦2,500</option>
                        <option value="westAfrica">West Africa — ₦7,500</option>
                        <option value="international">International — ₦15,000</option>
                      </select>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-3 mb-6 pt-4 border-t border-taupe/20 dark:border-border">
                      <div className="flex justify-between font-body text-[13px]">
                        <span className="text-ink/60 dark:text-muted-foreground">Subtotal</span>
                        <span className="text-ink dark:text-foreground">₦{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-body text-[13px]">
                        <span className="text-ink/60 dark:text-muted-foreground">Shipping</span>
                        <span className="text-ink dark:text-foreground">₦{shippingCost.toLocaleString()}</span>
                      </div>
                      <div className="pt-3 border-t border-taupe/10 dark:border-border/50 flex justify-between">
                        <span className="font-heading text-base text-ink dark:text-foreground">Total</span>
                        <span className="font-heading text-xl text-gold">₦{total.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
