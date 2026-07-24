'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, Sun, Moon } from 'lucide-react';
import { useCartStore } from '@/lib/store/useCartStore';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cart, setCartOpen, setSearchOpen } = useCartStore();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const cartCount = cart.length;
  const isHome = pathname === '/';
  const shouldBeSolid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Properties', href: '/#properties' },
    { label: 'Concierge', href: '/#concierge' },
    { label: 'Advisory', href: '/#advisory' },
    { label: 'Insights', href: '/#story' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          shouldBeSolid
            ? 'nav-blur border-b border-black/5 dark:border-white/5 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <nav className="flex justify-between items-center px-5 md:px-16 h-20 max-w-[1280px] mx-auto">
          {/* Logo */}
          <Link 
            href="/" 
            className={`font-extrabold text-2xl tracking-tight transition-colors duration-500 ${
              shouldBeSolid
                ? 'text-primary dark:text-white'
                : 'text-white'
            }`}
          >
            Landly
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors relative group ${
                  shouldBeSolid
                    ? 'text-on-surface-variant hover:text-primary dark:text-zinc-300 dark:hover:text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary rounded-full group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all relative flex items-center justify-center w-10 h-10 ${
                shouldBeSolid
                  ? 'text-on-surface-variant hover:text-primary hover:bg-black/5 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/5'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-5 h-5 text-amber-500" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-5 h-5 text-indigo-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className={`flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-xl transition-all ${
                shouldBeSolid
                  ? 'text-on-surface-variant hover:text-primary hover:bg-black/5 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/5'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-xs">
                <kbd className="px-1.5 py-0.5 bg-black/10 dark:bg-white/10 rounded text-[10px]">⌘K</kbd>
              </span>
            </button>

            {/* Cart / Shortlist */}
            <button
              id="cart-icon"
              onClick={() => setCartOpen(true)}
              className={`relative p-2.5 rounded-xl transition-all ${
                shouldBeSolid
                  ? 'text-on-surface-variant hover:text-primary hover:bg-black/5 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/5'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-on-primary text-[9px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* List Property CTA */}
            <Link
              href="/#contact"
              className={`hidden lg:block text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 ${
                shouldBeSolid
                  ? 'bg-primary text-on-primary hover:bg-primary-container shadow-lg shadow-primary/20'
                  : 'bg-white/15 text-white border border-white/30 hover:bg-white/25'
              }`}
            >
              List Property
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-xl transition-all ${
                shouldBeSolid ? 'text-on-surface-variant dark:text-zinc-300' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-0 right-0 z-40 bg-white/90 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-black/5 dark:border-white/10 shadow-xl md:hidden"
          >
            <div className="flex flex-col p-6 gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold text-on-surface dark:text-zinc-200 hover:text-primary dark:hover:text-white transition-colors py-2 border-b border-black/5 dark:border-white/5 last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="bg-primary text-on-primary px-6 py-3 rounded-full font-semibold text-center mt-2"
              >
                List Property
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
