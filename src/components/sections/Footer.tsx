'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, Check, Camera, Send, Globe, ArrowUp } from 'lucide-react';
import { newsletterSchema, NewsletterInput } from '@/lib/validation/schemas';
import { useAnimation } from '@/components/providers/AnimationProvider';

export default function Footer() {
  const { reducedMotion } = useAnimation();
  const [success, setSuccess] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = (data: NewsletterInput) => {
    console.log('Newsletter signup:', data.email);
    setSuccess(true);
    reset();
  };

  const onError = () => {
    // Increment the shake trigger to force refiring of the motion animation
    setShakeTrigger((prev) => prev + 1);
  };

  // Scroll to top helper
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    portfolio: [
      { label: 'Featured Estates', href: '#properties' },
      { label: 'Penthouses', href: '#properties' },
      { label: 'Mansions', href: '#properties' },
      { label: 'Kyoto Sanctuary', href: '/properties/zen-sanctuary' },
    ],
    concierge: [
      { label: 'Private Jet Booking', href: '#' },
      { label: 'Bespoke Advisory', href: '#' },
      { label: 'Art Curations', href: '#' },
      { label: 'Limo Transfers', href: '#' },
    ],
    company: [
      { label: 'Our Story', href: '#story' },
      { label: 'Design Ethos', href: '#story' },
      { label: 'Contact Advisors', href: '#' },
      { label: 'Legal & Privacy', href: '#' },
    ],
  };

  return (
    <footer className="relative bg-zinc-950 text-white overflow-hidden pt-24 pb-12">
      {/* Absolute Decorative Glow Circles */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 md:px-16 relative">
        
        {/* Newsletter Call-to-action Section with morph / shake validation */}
        <div className="bg-primary/20 border border-white/10 rounded-[40px] p-8 md:p-16 mb-20 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="w-full lg:w-1/2">
            <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">
              Insider Access
            </span>
            <h2 className="font-extrabold text-3xl md:text-4xl tracking-tight mb-4 text-white">
              Elevate Your Insight
            </h2>
            <p className="text-white/60 text-sm md:text-base max-w-md">
              Receive curated structural studies, off-market property alerts, and global luxury housing reports once a month.
            </p>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-start gap-3">
            <AnimatePresence mode="wait">
              {!success ? (
                /* Animated input form that shakes on invalid input submission */
                <motion.form
                  key="newsletter-form"
                  onSubmit={handleSubmit(onSubmit, onError)}
                  animate={shakeTrigger ? { x: [0, -8, 8, -8, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className="w-full flex flex-col sm:flex-row gap-3 relative"
                >
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                    <input
                      type="text"
                      {...register('email')}
                      placeholder="Enter your email for private insights"
                      className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-primary backdrop-blur-md transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-primary text-on-primary hover:bg-primary-container px-8 py-4 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                /* Success Morph checkmark animations */
                <motion.div
                  key="newsletter-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full bg-white/10 border border-primary/30 rounded-2xl p-4 flex items-center gap-4 text-white backdrop-blur-md"
                >
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 animate-scale-up">
                    <Check className="w-5 h-5 text-on-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Welcome to Landly Insights</h4>
                    <p className="text-xs text-white/60 mt-0.5">
                      You've been successfully subscribed to our private mailing circle.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message with Fade-in */}
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-medium text-red-400 pl-4"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 border-b border-white/5 pb-16 mb-12">
          {/* Logo & Description */}
          <div className="col-span-2">
            <Link href="/" className="font-extrabold text-2xl tracking-tight text-white mb-6 block">
              Landly
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-8">
              Exclusive real estate and concierge services for the world's most discerning individuals. Redefining modern luxury living since 2014.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary border border-white/10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary border border-white/10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary border border-white/10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white/80 mb-6">Buy</h4>
            <ul className="space-y-4 text-sm text-white/50">
              {footerLinks.portfolio.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white/80 mb-6">Concierge</h4>
            <ul className="space-y-4 text-sm text-white/50">
              {footerLinks.concierge.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white/80 mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/50">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/40 font-medium">
          <p>© {new Date().getFullYear()} Landly Portfolio Build. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            
            <button
              onClick={scrollToTop}
              className="bg-white/5 hover:bg-primary border border-white/10 rounded-full p-2.5 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer shadow-lg"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
