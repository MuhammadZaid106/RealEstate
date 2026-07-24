'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { X, Trash2, Calendar, Percent, ShoppingBag, CreditCard } from 'lucide-react';
import { useCartStore } from '@/lib/store/useCartStore';

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cart, removeFromCart, updateQuantity, clearCart } = useCartStore();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Disable body scroll when cart is open
  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  // Click outside to close drawer
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (cartOpen && drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setCartOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [cartOpen, setCartOpen]);

  // Compute subtotal based on price (or fractional price if a share is selected)
  const subtotal = cart.reduce((sum, item) => {
    const unitPrice = item.property.pricePerShare && item.sharePercentage 
      ? (item.property.pricePerShare * (item.sharePercentage / 10)) 
      : item.property.price;
    return sum + unitPrice * item.quantity;
  }, 0);

  // Smooth subtotal count-up/down using useMotionValue + useTransform
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => 
    Math.round(latest).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    })
  );

  useEffect(() => {
    const controls = animate(count, subtotal, { 
      duration: 0.75, 
      ease: [0.16, 1, 0.3, 1] // Out-expo ease
    });
    return () => controls.stop();
  }, [subtotal, count]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="relative w-full max-w-md h-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-2xl border-l border-white/20 dark:border-white/10 shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-bold font-sans text-lg text-primary">Your Shortlist</h2>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                  {cart.length}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="text-xs font-semibold text-primary hover:text-primary-container transition-colors px-2 py-1.5 rounded-lg hover:bg-primary/5"
                >
                  View Full Page
                </Link>
                <button
                  onClick={() => setCartOpen(false)}
                  className="text-on-surface-variant hover:text-primary transition-colors p-1.5 rounded-full hover:bg-black/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* List of Properties */}
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar space-y-4">
              <AnimatePresence initial={false}>
                {cart.length > 0 ? (
                  cart.map((item) => {
                    const price = item.property.pricePerShare && item.sharePercentage
                      ? (item.property.pricePerShare * (item.sharePercentage / 10))
                      : item.property.price;

                    return (
                      <motion.div
                        key={item.property.id}
                        layout
                        initial={{ opacity: 0, x: 50, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ 
                          x: '100%', 
                          opacity: 0, 
                          height: 0, 
                          marginBottom: 0, 
                          paddingTop: 0, 
                          paddingBottom: 0, 
                          overflow: 'hidden' 
                        }}
                        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                        className="flex gap-4 p-4 bg-white/50 dark:bg-zinc-900/50 border border-white/30 dark:border-white/5 rounded-2xl relative group"
                      >
                        {/* Image */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-zinc-100 flex-shrink-0">
                          <img
                            src={item.property.primaryImage}
                            alt={item.property.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h3 className="font-semibold text-sm text-on-background truncate">
                              {item.property.title}
                            </h3>
                            <p className="text-xs text-on-surface-variant/80 truncate">
                              {item.property.location}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2 mt-1">
                            {item.sharePercentage && item.sharePercentage < 100 ? (
                              <span className="inline-flex items-center gap-0.5 bg-secondary/10 text-secondary text-[10px] font-medium px-2 py-0.5 rounded-full">
                                <Percent className="w-2.5 h-2.5" />
                                {item.sharePercentage}% Ownership
                              </span>
                            ) : null}

                            {item.tourDate ? (
                              <span className="inline-flex items-center gap-0.5 bg-primary/10 text-primary text-[10px] font-medium px-2 py-0.5 rounded-full">
                                <Calendar className="w-2.5 h-2.5" />
                                {new Date(item.tourDate).toLocaleDateString(undefined, {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </span>
                            ) : null}
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-black/5 dark:border-white/5">
                            <span className="font-bold text-xs text-primary">
                              ${price.toLocaleString()}
                            </span>

                            {/* Quantity Editor */}
                            <div className="flex items-center border border-black/10 dark:border-white/10 rounded-lg overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.property.id, item.quantity - 1)}
                                className="px-2 py-0.5 hover:bg-black/5 dark:hover:bg-white/5 text-xs text-on-surface-variant"
                              >
                                -
                              </button>
                              <span className="px-2.5 text-xs font-medium text-on-surface">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.property.id, item.quantity + 1)}
                                className="px-2 py-0.5 hover:bg-black/5 dark:hover:bg-white/5 text-xs text-on-surface-variant"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => removeFromCart(item.property.id)}
                          className="absolute top-4 right-4 text-on-surface-variant hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    );
                  })
                ) : (
                  /* Empty state with floating shopping bag animation */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center h-[350px] text-center text-on-surface-variant px-4"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary"
                    >
                      <ShoppingBag className="w-8 h-8" />
                    </motion.div>
                    <h3 className="font-bold text-base text-on-background">Your Shortlist is Empty</h3>
                    <p className="text-xs max-w-xs mt-2 text-on-surface-variant/80">
                      Explore our hand-picked architectural estates and select a fractional share or book a private tour to begin.
                    </p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="mt-6 bg-primary text-on-primary px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-primary-container transition-all"
                    >
                      Explore Properties
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-black/5 dark:border-white/5 bg-white/40 dark:bg-zinc-950/40 space-y-4">
                <div className="flex justify-between items-center text-on-background">
                  <span className="font-medium text-sm text-on-surface-variant">Reservation Subtotal</span>
                  <motion.span className="font-bold text-lg text-primary">
                    {rounded}
                  </motion.span>
                </div>
                
                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="w-full bg-transparent text-primary border border-primary/20 dark:border-white/20 py-4 rounded-full font-label-md hover:bg-primary/5 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2 font-semibold text-sm shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  View & Edit Cart
                </Link>

                <button
                  onClick={() => {
                    alert('This is a portfolio demonstration. Use the Full Cart page for detailed checkout verification!');
                    clearCart();
                    setCartOpen(false);
                  }}
                  className="w-full bg-primary text-on-primary py-4 rounded-full font-label-md hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/10"
                >
                  <CreditCard className="w-4 h-4" />
                  Proceed to Secure Checkout
                </button>
                
                <button
                  onClick={clearCart}
                  className="w-full text-center text-xs text-on-surface-variant hover:text-red-500 transition-colors py-1"
                >
                  Clear All Reservations
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
