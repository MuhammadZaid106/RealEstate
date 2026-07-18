'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Bed, Bath, Square, Plus, Heart, Check, SlidersHorizontal } from 'lucide-react';
import { mockProperties } from '@/lib/mockData';
import { useCartStore } from '@/lib/store/useCartStore';
import { useAnimation } from '@/components/providers/AnimationProvider';

const categories = [
  { id: 'all', label: 'All Estates' },
  { id: 'villa', label: 'Villas' },
  { id: 'mansion', label: 'Mansions' },
  { id: 'penthouse', label: 'Penthouses' },
  { id: 'estate', label: 'Private Lands' },
];

export default function CategoryShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { filters, setFilter, addToCart, cart } = useCartStore();
  const { reducedMotion } = useAnimation();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter & Sort Logic
  const filteredProperties = mockProperties
    .filter((p) => {
      const matchesType = filters.type === 'all' || p.type === filters.type;
      const matchesLocation =
        !filters.location || p.location.toLowerCase().includes(filters.location.toLowerCase());
      const matchesPrice =
        p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];
      const matchesSearch =
        !filters.searchQuery ||
        p.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.searchQuery.toLowerCase());
      return matchesType && matchesLocation && matchesPrice && matchesSearch;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      return b.featured ? 1 : -1; // Default featured sorting
    });

  // GSAP ScrollTrigger batch revealing cards
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Re-register batch scroll triggers whenever the filtered product list changes
      ScrollTrigger.batch('.showcase-card', {
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        },
        start: 'top bottom-=50px',
        once: true,
      });
    }, gridRef);

    return () => ctx.revert();
  }, [filteredProperties, reducedMotion]);

  // Check if a property is already shortlisted
  const isShortlisted = (id: string) => cart.some((item) => item.property.id === id);

  // Dynamic layout helpers for asymmetric masonry rhythm
  const getCardLayout = (index: number) => {
    const layoutPatterns = [
      { span: 'col-span-1 md:col-span-2', height: 'h-[500px]' }, // Wide Card
      { span: 'col-span-1', height: 'h-[560px]' },             // Tall Card
      { span: 'col-span-1', height: 'h-[440px]' },             // Short Card
      { span: 'col-span-1 md:col-span-2', height: 'h-[480px]' }, // Standard Wide
      { span: 'col-span-1', height: 'h-[520px]' },             // Medium Tall
    ];
    return layoutPatterns[index % layoutPatterns.length];
  };

  return (
    <section id="properties" ref={containerRef} className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-3">
            Hand-Selected Masterpieces
          </span>
          <h2 className="font-extrabold text-4xl md:text-5xl text-on-surface tracking-tight">
            Curated Collections
          </h2>
        </div>

        {/* Sticky Filters & Sort Bar */}
        <div className="sticky top-20 z-30 bg-white/70 dark:bg-zinc-950/70 border border-white/20 dark:border-white/5 backdrop-blur-xl rounded-2xl p-4 mb-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex overflow-x-auto w-full md:w-auto no-scrollbar gap-1.5 pb-2 md:pb-0">
            {categories.map((cat) => {
              const active = filters.type === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilter('type', cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    active ? 'text-on-primary' : 'text-on-surface-variant hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {/* Framer motion animated layout pill */}
                  {active && (
                    <motion.div
                      layoutId="active-filter-pill"
                      className="absolute inset-0 bg-primary rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sort & Settings */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-on-surface-variant/80">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilter('sortBy', e.target.value as any)}
                className="bg-black/5 dark:bg-white/5 border-none rounded-xl py-2 px-3 text-xs font-semibold focus:ring-1 focus:ring-primary text-on-surface cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="flex items-center gap-2 border border-black/10 dark:border-white/10 hover:border-primary px-4 py-2 rounded-xl text-xs font-semibold text-on-surface transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-2xl p-6 mb-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Location Filter */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Location</label>
                  <input
                    type="text"
                    value={filters.location}
                    onChange={(e) => setFilter('location', e.target.value)}
                    placeholder="e.g. Italy, New York, CA..."
                    className="w-full bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Price Range Filter */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Price Cap</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={40000000}
                      step={1000000}
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilter('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <span className="text-xs font-bold text-primary min-w-[70px]">
                      Under ${(filters.priceRange[1] / 1000000).toFixed(0)}M
                    </span>
                  </div>
                </div>

                {/* Search Term */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Key Phrase</label>
                  <input
                    type="text"
                    value={filters.searchQuery}
                    onChange={(e) => setFilter('searchQuery', e.target.value)}
                    placeholder="Search keywords..."
                    className="w-full bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asymmetric Product Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
        >
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property, idx) => {
              const layout = getCardLayout(idx);
              const shortlisted = isShortlisted(property.id);

              return (
                <motion.div
                  key={property.id}
                  className={`group relative overflow-hidden rounded-3xl showcase-card bg-zinc-50 dark:bg-zinc-900/40 border border-black/5 dark:border-white/5 cursor-pointer ${layout.span} ${layout.height} ${
                    reducedMotion ? '' : 'opacity-0 translate-y-10'
                  }`}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                >
                  <Link href={`/properties/${property.id}`}>
                    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                      {/* Image Crossfade: Primary & Secondary */}
                      <img
                        src={property.primaryImage}
                        alt={property.title}
                        className="w-full h-full object-cover transition-all duration-[800ms] group-hover:scale-105 group-hover:opacity-0"
                      />
                      <img
                        src={property.secondaryImage}
                        alt={`${property.title} alternative view`}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[800ms]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/5" />
                    </div>
                  </Link>

                  {/* Top Status Labels */}
                  <div className="absolute top-6 left-6 z-10 flex gap-2">
                    <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg">
                      {property.status}
                    </span>
                  </div>

                  {/* Add / Shortlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      addToCart(property);
                    }}
                    className="absolute top-5 right-5 z-20 w-11 h-11 bg-white/20 hover:bg-white border border-white/20 rounded-full flex items-center justify-center text-white hover:text-primary backdrop-blur-md transition-all duration-300 shadow-xl"
                  >
                    {shortlisted ? (
                      <Check className="w-4 h-4 text-primary animate-scale-up" />
                    ) : (
                      <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    )}
                  </button>

                  {/* Glassmorphic Info Overlay Card (translates up on hover) */}
                  <div className="absolute inset-x-5 bottom-5 z-10 glass-card p-5 rounded-2xl translate-y-3 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-extrabold text-lg text-primary truncate max-w-[180px] md:max-w-[220px]">
                          {property.title}
                        </h3>
                        <p className="text-on-surface-variant text-xs flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          {property.location}
                        </p>
                      </div>
                      <span className="bg-primary/10 text-primary text-xs font-extrabold px-3 py-1.5 rounded-full border border-primary/10">
                        ${property.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex gap-4 mt-4 border-t border-black/5 dark:border-white/5 pt-4 text-on-surface-variant text-xs">
                      <span className="flex items-center gap-1.5">
                        <Bed className="w-3.5 h-3.5 text-primary" />
                        {property.specs.beds} Beds
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath className="w-3.5 h-3.5 text-primary" />
                        {property.specs.baths} Baths
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Square className="w-3.5 h-3.5 text-primary" />
                        {property.specs.area.toLocaleString()} sqft
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-center text-on-surface-variant">
              <SlidersHorizontal className="w-12 h-12 text-primary/30 mb-4" />
              <h3 className="font-bold text-lg text-on-surface">No Curated Matches</h3>
              <p className="text-xs max-w-sm mt-2 text-on-surface-variant/80">
                Adjust your filters or query to explore other modern residences in our portfolio.
              </p>
              <button
                onClick={() => setFilter('type', 'all')}
                className="mt-6 bg-primary text-on-primary px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-primary-container transition-all"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
