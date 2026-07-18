'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import {
  MapPin, Bed, Bath, Square, Calendar, Percent,
  ArrowLeft, Check, Star, ShieldCheck, ChevronDown, Clock
} from 'lucide-react';

import AnimationProvider from '@/components/providers/AnimationProvider';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import SearchPalette from '@/components/search/SearchPalette';
import CartDrawer from '@/components/cart/CartDrawer';

import { mockProperties } from '@/lib/mockData';
import { useCartStore } from '@/lib/store/useCartStore';
import { useAnimation } from '@/components/providers/AnimationProvider';
import { tourBookingSchema, TourBookingInput } from '@/lib/validation/schemas';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { reducedMotion } = useAnimation();
  const { addToCart, cart, setCartOpen } = useCartStore();

  const propertyId = params.id as string;
  const property = mockProperties.find((p) => p.id === propertyId);

  // States
  const [activeImage, setActiveImage] = useState('');
  const [sharePercent, setSharePercent] = useState<10 | 25 | 100>(100);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Refs for Fly-To-Cart Animation
  const galleryRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // React Hook Form for Virtual Tour booking
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TourBookingInput>({
    resolver: zodResolver(tourBookingSchema),
  });

  // Set initial active image when property loads
  useEffect(() => {
    if (property) {
      setActiveImage(property.primaryImage);
    }
  }, [property]);

  if (!property) {
    return (
      <AnimationProvider>
        <Header />
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-20">
          <h2 className="font-extrabold text-2xl text-on-surface mb-2">Estate Not Found</h2>
          <p className="text-on-surface-variant text-sm max-w-sm mb-6">
            The architectural estate you are looking for does not exist in our current portfolio.
          </p>
          <Link
            href="/"
            className="bg-primary text-on-primary font-semibold text-xs px-6 py-3 rounded-full hover:bg-primary-container transition-all"
          >
            Return to Portfolio
          </Link>
        </div>
        <Footer />
      </AnimationProvider>
    );
  }

  // Handle share selection (Multiplies price based on fractional weight)
  const getCurrentPrice = () => {
    if (sharePercent === 100) return property.price;
    if (property.pricePerShare) {
      return property.pricePerShare * (sharePercent / 10);
    }
    return property.price * (sharePercent / 100);
  };

  // Flying Image Add-To-Cart Animation using GSAP two-stage Bezier/Arc curve
  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Trigger Zustand Store Add
    addToCart(property, sharePercent);

    if (reducedMotion) return;

    // 2. Perform flying clone animation
    const buttonElement = buttonRef.current;
    const cartIconElement = document.getElementById('cart-icon');

    if (buttonElement && cartIconElement) {
      const btnRect = buttonElement.getBoundingClientRect();
      const cartRect = cartIconElement.getBoundingClientRect();

      // Create a floating container element in the document body
      const flyingImage = document.createElement('img');
      flyingImage.src = property.primaryImage;
      flyingImage.style.position = 'fixed';
      flyingImage.style.top = `${btnRect.top}px`;
      flyingImage.style.left = `${btnRect.left + btnRect.width / 2 - 30}px`;
      flyingImage.style.width = '60px';
      flyingImage.style.height = '60px';
      flyingImage.style.objectFit = 'cover';
      flyingImage.style.borderRadius = '12px';
      flyingImage.style.zIndex = '99999';
      flyingImage.style.pointerEvents = 'none';
      flyingImage.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';

      document.body.appendChild(flyingImage);

      // Target positions
      const targetX = cartRect.left + cartRect.width / 2 - 30;
      const targetY = cartRect.top;

      // Animate with two different easing timelines to simulate a curved parabolic arc
      gsap.to(flyingImage, {
        x: targetX,
        duration: 0.85,
        ease: 'power1.out',
      });

      gsap.to(flyingImage, {
        y: targetY,
        scale: 0.15,
        opacity: 0.3,
        duration: 0.85,
        ease: 'power2.in',
        onComplete: () => {
          // Remove from DOM
          flyingImage.remove();
          
          // Trigger Header Cart Bag icon bounce highlight
          gsap.fromTo(
            cartIconElement,
            { scale: 1.0 },
            {
              scale: 1.25,
              duration: 0.12,
              yoyo: true,
              repeat: 1,
              ease: 'power1.out',
            }
          );
        },
      });
    }
  };

  const handleBookingSubmit = (data: TourBookingInput) => {
    console.log('Book Tour Request:', data);
    setBookingSuccess(true);
    reset();
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  return (
    <AnimationProvider>
      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow pt-24 pb-20 bg-zinc-50 dark:bg-zinc-950">
          <div className="max-w-[1280px] mx-auto px-5 md:px-16">
            
            {/* Back Button */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary mb-8 group transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Curated Collection</span>
            </Link>

            {/* Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column: Sticky Gallery (Span 7) */}
              <div ref={galleryRef} className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
                
                {/* Main Showcase Image with Framer Motion Transition */}
                <div className="relative aspect-[16/10] w-full rounded-[32px] overflow-hidden shadow-xl bg-zinc-200">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImage}
                      src={activeImage}
                      alt={property.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  
                  {/* Status Overlay */}
                  <div className="absolute top-6 left-6 z-10 flex gap-2">
                    <span className="bg-primary text-on-primary text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg">
                      {property.status}
                    </span>
                  </div>
                </div>

                {/* Thumbnails list */}
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  {property.gallery.map((img, idx) => {
                    const active = activeImage === img;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        className={`relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 ${
                          active ? 'ring-2 ring-primary scale-95 shadow-md' : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="Thumbnail view" className="w-full h-full object-cover" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Scrollable Information & Actions (Span 5) */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* Estate Header */}
                <div>
                  <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">
                    {property.location}
                  </span>
                  <h1 className="font-extrabold text-3xl md:text-4xl text-on-surface tracking-tight mb-2">
                    {property.title}
                  </h1>
                  <p className="text-on-surface-variant text-base leading-relaxed">
                    {property.subtitle}
                  </p>
                </div>

                {/* Price Display */}
                <div className="border-t border-b border-black/5 dark:border-white/5 py-5 flex items-center justify-between">
                  <div>
                    <p className="text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                      {sharePercent === 100 ? 'Full Ownership Price' : `${sharePercent}% Fractional Share`}
                    </p>
                    <h2 className="text-primary font-extrabold text-3xl mt-1">
                      ${getCurrentPrice().toLocaleString()}
                    </h2>
                  </div>
                  <span className="flex items-center gap-1 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 text-xs font-bold px-3 py-1.5 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {property.rating.toFixed(2)}
                  </span>
                </div>

                {/* Specification Icons Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-4 rounded-2xl text-center">
                    <Bed className="w-5 h-5 text-primary mx-auto mb-2" />
                    <span className="block font-bold text-sm text-on-surface">{property.specs.beds}</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Beds</span>
                  </div>
                  <div className="bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-4 rounded-2xl text-center">
                    <Bath className="w-5 h-5 text-primary mx-auto mb-2" />
                    <span className="block font-bold text-sm text-on-surface">{property.specs.baths}</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Baths</span>
                  </div>
                  <div className="bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-4 rounded-2xl text-center">
                    <Square className="w-4 h-4 text-primary mx-auto mb-2.5" />
                    <span className="block font-bold text-sm text-on-surface">
                      {property.specs.area.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Sq Ft</span>
                  </div>
                </div>

                {/* Ownership Variant Selector (Fractional Ownership option) */}
                {property.pricePerShare && (
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                      <Percent className="w-3.5 h-3.5 text-primary" />
                      Ownership Shares
                    </label>
                    <div className="flex gap-3">
                      {([10, 25, 100] as const).map((opt) => {
                        const active = sharePercent === opt;
                        return (
                          <motion.button
                            key={opt}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSharePercent(opt)}
                            className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                              active
                                ? 'bg-primary text-on-primary border-primary shadow-md'
                                : 'bg-white dark:bg-zinc-900 text-on-surface border-black/10 dark:border-white/10 hover:border-primary'
                            }`}
                          >
                            {opt === 100 ? '100% Full' : `${opt}% Share`}
                          </motion.button>
                        );
                      })}
                    </div>
                    <p className="text-[10px] text-on-surface-variant/80">
                      *Fractional shares entitle you to co-ownership and proportional resort weeks per calendar year.
                    </p>
                  </div>
                )}

                {/* Add to Shortlist & Reserve Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    ref={buttonRef}
                    onClick={handleReserve}
                    className="flex-1 bg-primary text-on-primary py-4 px-6 rounded-full font-semibold text-xs tracking-wider uppercase hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/20 cursor-pointer"
                  >
                    Reserve Deposit Share
                  </button>

                  <button
                    onClick={() => {
                      addToCart(property, sharePercent);
                      setCartOpen(true);
                    }}
                    className="bg-white dark:bg-zinc-900 text-on-surface border border-black/10 dark:border-white/10 hover:border-primary px-6 py-4 rounded-full font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Shortlist
                  </button>
                </div>

                {/* Descriptive Copy */}
                <div className="space-y-4 pt-4 border-t border-black/5 dark:border-white/5">
                  <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider">
                    Architectural Legacy
                  </h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {property.longDescription}
                  </p>
                </div>

                {/* Amenities section */}
                <div className="space-y-3">
                  <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider">
                    Key Features
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((item) => (
                      <span
                        key={item}
                        className="bg-primary/5 text-primary text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Reviews Accordion with Height Animation */}
                <div className="border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900/40">
                  <button
                    onClick={() => setReviewsOpen(!reviewsOpen)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-sm text-on-surface focus:outline-none"
                  >
                    <span>Client Endorsements ({property.reviews.length})</span>
                    <ChevronDown
                      className={`w-4 h-4 text-primary transition-transform duration-300 ${
                        reviewsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {reviewsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden border-t border-black/5 dark:border-white/5"
                      >
                        <div className="p-5 space-y-6">
                          {property.reviews.length > 0 ? (
                            property.reviews.map((rev) => (
                              <div key={rev.id} className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={rev.avatar}
                                      alt={rev.author}
                                      className="w-8 h-8 rounded-full object-cover"
                                    />
                                    <div>
                                      <h4 className="font-semibold text-xs text-on-surface">
                                        {rev.author}
                                      </h4>
                                      <span className="text-[10px] text-on-surface-variant/80">
                                        {rev.date}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`w-3 h-3 ${
                                          i < rev.rating ? 'fill-current' : 'text-zinc-300'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-xs text-on-surface-variant leading-relaxed pl-11">
                                  "{rev.comment}"
                                </p>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-on-surface-variant/80 italic text-center py-4">
                              No client reviews recorded for this estate yet.
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Virtual Tour Booking Form Section */}
                <div className="bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="w-5 h-5" />
                    <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider">
                      Book Private Concierge Tour
                    </h3>
                  </div>

                  <AnimatePresence mode="wait">
                    {!bookingSuccess ? (
                      <motion.form
                        key="booking-form"
                        onSubmit={handleSubmit(handleBookingSubmit)}
                        className="space-y-3"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              {...register('name')}
                              placeholder="Full Name"
                              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-black/10 dark:border-white/10 rounded-xl px-3.5 py-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                            />
                            {errors.name && (
                              <p className="text-[10px] text-red-500 mt-1 pl-1">
                                {errors.name.message}
                              </p>
                            )}
                          </div>

                          <div>
                            <input
                              type="text"
                              {...register('email')}
                              placeholder="Email Address"
                              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-black/10 dark:border-white/10 rounded-xl px-3.5 py-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                            />
                            {errors.email && (
                              <p className="text-[10px] text-red-500 mt-1 pl-1">
                                {errors.email.message}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <input
                            type="date"
                            {...register('date')}
                            className="w-full bg-zinc-50 dark:bg-zinc-950 border border-black/10 dark:border-white/10 rounded-xl px-3.5 py-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none text-on-surface-variant"
                          />
                          {errors.date && (
                            <p className="text-[10px] text-red-500 mt-1 pl-1">
                              {errors.date.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <textarea
                            {...register('message')}
                            placeholder="Concierge requests or message details (optional)..."
                            rows={3}
                            className="w-full bg-zinc-50 dark:bg-zinc-950 border border-black/10 dark:border-white/10 rounded-xl p-3.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-secondary text-on-secondary hover:bg-secondary/90 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                        >
                          Request Private Booking
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="booking-success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center space-y-2"
                      >
                        <Check className="w-8 h-8 text-primary mx-auto" />
                        <h4 className="font-bold text-sm text-primary">Consultation Scheduled</h4>
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          A private concierge agent will contact you at your email address within 2 hours to confirm your exclusive viewing dates.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>

            </div>

          </div>
        </main>

        <Footer />
        
        {/* Modals */}
        <SearchPalette />
        <CartDrawer />
      </div>
    </AnimationProvider>
  );
}
