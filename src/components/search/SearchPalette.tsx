'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, MapPin, Building, ArrowRight } from 'lucide-react';
import Fuse from 'fuse.js';
import { mockProperties } from '@/lib/mockData';
import { useCartStore } from '@/lib/store/useCartStore';

const fuse = new Fuse(mockProperties, {
  keys: ['title', 'location', 'type', 'amenities', 'subtitle'],
  threshold: 0.35,
});

export default function SearchPalette() {
  const router = useRouter();
  const { searchOpen, setSearchOpen } = useCartStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(mockProperties.slice(0, 4)); // Default suggestions
  const inputRef = useRef<HTMLInputElement>(null);

  // Toggle search palette on ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, setSearchOpen]);

  // Focus input when opened
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      setQuery('');
      setResults(mockProperties.slice(0, 4));
    }
  }, [searchOpen]);

  // Handle input search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === '') {
      setResults(mockProperties.slice(0, 4));
    } else {
      const searchResults = fuse.search(value).map((r) => r.item);
      setResults(searchResults);
    }
  };

  const handleSelectProperty = (id: string) => {
    setSearchOpen(false);
    router.push(`/properties/${id}`);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 md:pt-32 px-4">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-black/30 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-6 py-4 border-b border-black/5 dark:border-white/5 gap-4">
              <Search className="w-5 h-5 text-primary" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={handleSearch}
                placeholder="Search estates by city, country, type, or key features..."
                className="w-full bg-transparent text-on-background placeholder:text-on-surface-variant/50 focus:outline-none text-base border-none ring-0 p-0"
              />
              <kbd className="hidden md:inline-flex items-center gap-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-md px-2 py-0.5 text-xs text-on-surface-variant font-sans font-medium">
                ESC
              </kbd>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results Panel */}
            <div className="max-h-[350px] overflow-y-auto p-4 no-scrollbar space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant/60 px-3 pb-2">
                {query ? 'Search Results' : 'Suggested Properties'}
              </p>

              {results.length > 0 ? (
                results.map((property) => (
                  <button
                    key={property.id}
                    onClick={() => handleSelectProperty(property.id)}
                    className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 text-left group transition-all"
                  >
                    <div className="flex gap-4 items-center">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-zinc-200">
                        <img
                          src={property.primaryImage}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-on-background text-sm group-hover:text-primary transition-colors">
                          {property.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-on-surface-variant/80 mt-1">
                          <span className="flex items-center gap-0.5">
                            <MapPin className="w-3 h-3 text-primary" />
                            {property.location}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-black/20 dark:bg-white/20" />
                          <span className="flex items-center gap-0.5">
                            <Building className="w-3 h-3 text-secondary" />
                            {property.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-primary text-xs bg-primary/10 px-3 py-1 rounded-full">
                        ${property.price.toLocaleString()}
                      </span>
                      <ArrowRight className="w-4 h-4 text-on-surface-variant opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </div>
                  </button>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center text-on-surface-variant">
                  <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mb-3">
                    <X className="w-6 h-6 text-red-500" />
                  </div>
                  <h4 className="font-semibold text-sm text-on-background">No Results Found</h4>
                  <p className="text-xs max-w-xs mt-1">
                    We couldn't find anything matching "{query}". Try checking your spelling or using wider search terms.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
