'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Trash2, Calendar, Percent, CreditCard, 
  ArrowLeft, MapPin, Sparkles, ShieldCheck, CheckCircle2, User, Mail
} from 'lucide-react';

import AnimationProvider from '@/components/providers/AnimationProvider';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import SearchPalette from '@/components/search/SearchPalette';
import CartDrawer from '@/components/cart/CartDrawer';

import { useCartStore } from '@/lib/store/useCartStore';
import { checkoutSchema, CheckoutInput } from '@/lib/validation/schemas';

export default function CartPage() {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    updateShare, 
    updateTourDate, 
    clearCart 
  } = useCartStore();

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState<{
    fullName: string;
    email: string;
    totalAmount: number;
    itemsCount: number;
  } | null>(null);

  // Compute pricing
  const subtotal = cart.reduce((sum, item) => {
    const unitPrice = item.property.pricePerShare && item.sharePercentage 
      ? (item.property.pricePerShare * (item.sharePercentage / 10)) 
      : item.property.price;
    return sum + unitPrice * item.quantity;
  }, 0);

  // Booking deposit is 1% of total reservation price
  const reservationDeposit = subtotal * 0.01;
  const adminFee = cart.length > 0 ? 1500 : 0;
  const total = reservationDeposit + adminFee;

  // React Hook Form for Checkout
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      sharePercent: 100,
      cardNumber: '',
      expiry: '',
      cvv: '',
    }
  });

  // Automatically update the sharePercent in validation schema based on first item or default to 100
  useEffect(() => {
    if (cart.length > 0) {
      const firstItemShare = cart[0].sharePercentage || 100;
      setValue('sharePercent', firstItemShare);
    }
  }, [cart, setValue]);

  const onSubmit = async (data: CheckoutInput) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLastOrderDetails({
      fullName: data.fullName,
      email: data.email,
      totalAmount: total,
      itemsCount: cart.reduce((count, item) => count + item.quantity, 0),
    });
    setCheckoutSuccess(true);
    clearCart();
    reset();
  };

  return (
    <AnimationProvider>
      <div className="flex flex-col min-h-screen bg-background text-on-background">
        {/* Navigation Bar */}
        <Header />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-24 md:py-32">
          {/* Back button */}
          <div className="mb-8">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary-container transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Estates
            </Link>
          </div>

          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-primary font-sans">
                Your Curated Portfolio
              </h1>
              <p className="text-sm text-on-surface-variant/80">
                Review and secure your architectural estate reservations.
              </p>
            </div>
          </div>

          {cart.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Cart Items List */}
              <div className="lg:col-span-8 space-y-6">
                <AnimatePresence initial={false}>
                  {cart.map((item) => {
                    const unitPrice = item.property.pricePerShare && item.sharePercentage
                      ? (item.property.pricePerShare * (item.sharePercentage / 10))
                      : item.property.price;
                    
                    const itemTotal = unitPrice * item.quantity;

                    return (
                      <motion.div
                        key={item.property.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="glass-card rounded-2xl p-6 relative overflow-hidden group shadow-sm flex flex-col md:flex-row gap-6"
                      >
                        {/* Image section with zoom on hover */}
                        <div className="w-full md:w-48 h-40 md:h-auto rounded-xl overflow-hidden bg-zinc-100 flex-shrink-0 relative">
                          <img
                            src={item.property.primaryImage}
                            alt={item.property.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-primary/90 text-on-primary text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm uppercase">
                            {item.property.type}
                          </div>
                        </div>

                        {/* Details section */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="flex justify-between items-start gap-4">
                              <h3 className="font-bold text-lg text-on-background group-hover:text-primary transition-colors">
                                {item.property.title}
                              </h3>
                              <button
                                onClick={() => removeFromCart(item.property.id)}
                                className="text-on-surface-variant/60 hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
                                title="Remove property"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-on-surface-variant flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-primary" />
                              {item.property.location}
                            </p>
                          </div>

                          {/* Ownership presets & Custom slider */}
                          <div className="mt-4 space-y-2">
                            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">
                              Ownership Share Selection
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {[10, 25, 50, 100].map((percentage) => (
                                <button
                                  key={percentage}
                                  type="button"
                                  onClick={() => updateShare(item.property.id, percentage)}
                                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                                    item.sharePercentage === percentage
                                      ? 'bg-primary text-on-primary border-primary shadow-sm shadow-primary/20'
                                      : 'bg-black/5 dark:bg-white/5 text-on-surface-variant border-transparent hover:bg-black/10 dark:hover:bg-white/10'
                                  }`}
                                >
                                  {percentage}% {percentage === 100 ? 'Full' : 'Fractional'}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Tour Date Reservation */}
                          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-black/5 dark:border-white/5">
                            <div className="flex flex-col gap-1.5 w-full sm:max-w-[220px]">
                              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">
                                Private Tour Date
                              </span>
                              <div className="relative flex items-center">
                                <Calendar className="absolute left-3 w-4 h-4 text-primary pointer-events-none" />
                                <input
                                  type="date"
                                  value={item.tourDate || ''}
                                  onChange={(e) => updateTourDate(item.property.id, e.target.value)}
                                  className="w-full pl-9 pr-3 py-2 text-xs font-medium bg-black/5 dark:bg-white/5 border border-transparent rounded-xl focus:border-primary focus:outline-none text-on-surface"
                                />
                              </div>
                            </div>

                            {/* Quantity & Unit Pricing */}
                            <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                              <div className="text-right">
                                <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block">
                                  Reservation Price
                                </span>
                                <span className="font-bold text-sm text-primary">
                                  ${unitPrice.toLocaleString()}
                                </span>
                              </div>

                              <div className="flex flex-col gap-1 items-end">
                                <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block">
                                  Units
                                </span>
                                <div className="flex items-center border border-black/10 dark:border-white/10 rounded-xl overflow-hidden bg-white/50 dark:bg-zinc-900/50">
                                  <button
                                    onClick={() => updateQuantity(item.property.id, item.quantity - 1)}
                                    className="px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 text-xs text-on-surface-variant font-bold"
                                  >
                                    -
                                  </button>
                                  <span className="px-3 text-xs font-bold text-on-surface">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.property.id, item.quantity + 1)}
                                    className="px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 text-xs text-on-surface-variant font-bold"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Right Column: Checkout Summary Form */}
              <div className="lg:col-span-4 space-y-6">
                {/* Cost Summary */}
                <div className="glass-card rounded-2xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-primary font-sans mb-4 border-b border-black/5 dark:border-white/5 pb-2">
                    Reservation Summary
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Total Portfolio Value</span>
                      <span className="font-medium text-on-surface">${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant items-center">
                      <span className="flex items-center gap-1">
                        Secure Deposit (1%)
                        <span className="bg-primary/10 text-primary text-[9px] font-bold px-1.5 py-0.5 rounded">Refundable</span>
                      </span>
                      <span className="font-medium text-on-surface">${reservationDeposit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Administrative Setup</span>
                      <span className="font-medium text-on-surface">${adminFee.toLocaleString()}</span>
                    </div>
                    <div className="pt-3 border-t border-black/5 dark:border-white/5 flex justify-between items-center text-on-background font-bold text-base">
                      <span className="text-primary">Due Today</span>
                      <span className="text-primary">${total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Secure Checkout Form */}
                <div className="glass-card rounded-2xl p-6 shadow-sm border border-primary/10">
                  <div className="flex items-center gap-2 mb-4 border-b border-black/5 dark:border-white/5 pb-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <h2 className="text-base font-bold text-on-background">
                      Secure Booking Deposit
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-on-surface-variant flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-primary" /> Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        {...register('fullName')}
                        className={`w-full px-4 py-2.5 text-xs bg-black/5 dark:bg-white/5 rounded-xl border ${
                          errors.fullName ? 'border-red-500' : 'border-transparent focus:border-primary'
                        } focus:outline-none text-on-surface`}
                      />
                      {errors.fullName && (
                        <p className="text-[10px] text-red-500 font-medium">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-on-surface-variant flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-primary" /> Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        {...register('email')}
                        className={`w-full px-4 py-2.5 text-xs bg-black/5 dark:bg-white/5 rounded-xl border ${
                          errors.email ? 'border-red-500' : 'border-transparent focus:border-primary'
                        } focus:outline-none text-on-surface`}
                      />
                      {errors.email && (
                        <p className="text-[10px] text-red-500 font-medium">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Card Number */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-on-surface-variant flex items-center gap-1.5">
                        <CreditCard className="w-3.5 h-3.5 text-primary" /> Card Number
                      </label>
                      <input
                        type="text"
                        maxLength={16}
                        placeholder="4111222233334444"
                        {...register('cardNumber')}
                        className={`w-full px-4 py-2.5 text-xs bg-black/5 dark:bg-white/5 rounded-xl border ${
                          errors.cardNumber ? 'border-red-500' : 'border-transparent focus:border-primary'
                        } focus:outline-none text-on-surface`}
                      />
                      {errors.cardNumber && (
                        <p className="text-[10px] text-red-500 font-medium">{errors.cardNumber.message}</p>
                      )}
                    </div>

                    {/* Expiry & CVV */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-on-surface-variant">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="12/28"
                          maxLength={5}
                          {...register('expiry')}
                          className={`w-full px-4 py-2.5 text-xs bg-black/5 dark:bg-white/5 rounded-xl border ${
                            errors.expiry ? 'border-red-500' : 'border-transparent focus:border-primary'
                          } focus:outline-none text-on-surface`}
                        />
                        {errors.expiry && (
                          <p className="text-[10px] text-red-500 font-medium">{errors.expiry.message}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-on-surface-variant">CVV</label>
                        <input
                          type="password"
                          placeholder="123"
                          maxLength={4}
                          {...register('cvv')}
                          className={`w-full px-4 py-2.5 text-xs bg-black/5 dark:bg-white/5 rounded-xl border ${
                            errors.cvv ? 'border-red-500' : 'border-transparent focus:border-primary'
                          } focus:outline-none text-on-surface`}
                        />
                        {errors.cvv && (
                          <p className="text-[10px] text-red-500 font-medium">{errors.cvv.message}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-on-primary py-4 rounded-xl font-semibold text-xs hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/10 mt-6 disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4" />
                          Confirm Reserve Deposit
                        </>
                      )}
                    </button>

                    <p className="text-[9px] text-center text-on-surface-variant/75 mt-2">
                      Your credentials are fully encrypted. Refund requests are processed within 24 hours.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="glass-card rounded-3xl p-12 text-center max-w-2xl mx-auto shadow-sm py-16 flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary"
              >
                <ShoppingBag className="w-10 h-10" />
              </motion.div>
              <h2 className="text-2xl font-bold text-on-background font-sans mb-3">
                Your Reservation Portfolio is Empty
              </h2>
              <p className="text-sm text-on-surface-variant/80 max-w-md mb-8 leading-relaxed">
                Explore our hand-picked architectural estates and select a fractional share or book a private tour to begin curated ownership.
              </p>
              <Link
                href="/"
                className="bg-primary text-on-primary px-8 py-3.5 rounded-full text-xs font-bold hover:bg-primary-container transition-all shadow-lg shadow-primary/15"
              >
                Explore Properties
              </Link>
            </div>
          )}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Success Modal Overlay */}
        <AnimatePresence>
          {checkoutSuccess && lastOrderDetails && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCheckoutSuccess(false)}
                className="absolute inset-0 bg-black/45 dark:bg-black/60 backdrop-blur-md"
              />

              {/* Dialog Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative bg-white dark:bg-zinc-950 border border-black/5 dark:border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl z-10 text-center space-y-6"
              >
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    <Sparkles className="w-3 h-3" /> Booking Secured
                  </span>
                  <h3 className="text-xl font-bold text-on-background font-sans">
                    Deposit Successfully Reserved!
                  </h3>
                  <p className="text-xs text-on-surface-variant/80 max-w-xs mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-primary">{lastOrderDetails.fullName}</span>. An invoice and tour reservation schedules have been dispatched to <span className="font-semibold text-primary">{lastOrderDetails.email}</span>.
                  </p>
                </div>

                {/* Details list */}
                <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-4 text-xs space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Properties Reserved</span>
                    <span className="font-bold text-on-surface">{lastOrderDetails.itemsCount} Listings</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Booking Charge (Paid)</span>
                    <span className="font-bold text-primary">${lastOrderDetails.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Payment Mode</span>
                    <span className="font-bold text-on-surface">Secure Card Deposit</span>
                  </div>
                </div>

                <button
                  onClick={() => setCheckoutSuccess(false)}
                  className="w-full bg-primary text-on-primary py-3.5 rounded-xl font-semibold text-xs hover:bg-primary-container transition-all shadow-md"
                >
                  Close Receipt
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Modal Overlays */}
        <SearchPalette />
        <CartDrawer />
      </div>
    </AnimationProvider>
  );
}