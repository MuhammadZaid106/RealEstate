'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Search } from 'lucide-react';
import SplitText from '@/components/ui/SplitText';
import Magnetic from '@/components/ui/Magnetic';
import { useAnimation } from '@/components/providers/AnimationProvider';
import { useCartStore } from '@/lib/store/useCartStore';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  
  const { reducedMotion } = useAnimation();
  const { setSearchOpen } = useCartStore();

  useEffect(() => {
    // GSAP Context scopes triggers so they clean up easily on unmount
    const ctx = gsap.context(() => {
      // 1. Ken Burns looping scale effect on background image
      gsap.fromTo(
        bgImageRef.current,
        { scale: 1.0 },
        {
          scale: 1.08,
          duration: 10,
          repeat: -1,
          yoyo: true,
          ease: 'none',
        }
      );

      if (reducedMotion) return;

      // 2. Parallax effect: background image moves slower than foreground
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 3. Pinned foreground content with fade-out
      gsap.to(headlineRef.current, {
        opacity: 0,
        y: -50,
        scale: 0.98,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '50% top',
          scrub: true,
        },
      });

      gsap.to(searchBarRef.current, {
        opacity: 0,
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '40% top',
          scrub: true,
        },
      });

      // 4. Scroll indicator fade out quickly
      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '15% top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[140vh] bg-primary overflow-hidden"
    >
      {/* Background Layer with Parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
      >
        <img
          ref={bgImageRef}
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury modernist villa at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 bg-gradient-to-b from-black/20 via-transparent to-background/95" />
      </div>

      {/* Pinned Content Layer */}
      <div
        ref={contentRef}
        className="absolute inset-0 w-full h-screen flex flex-col justify-center items-center z-10 text-center px-4"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          {/* Tagline */}
          <span className="text-white/60 font-semibold text-xs uppercase tracking-widest mb-4 inline-block bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
            DISCOVER THE UNMATCHED
          </span>

          {/* Headline - SplitText animated characters */}
          <div ref={headlineRef} className="mb-8">
            <h1 className="font-extrabold text-white text-5xl md:text-7xl leading-[1.1] tracking-tight max-w-3xl drop-shadow-2xl">
              <SplitText text="Defining the Art of Modern Living" delay={0.2} />
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-normal max-w-xl mx-auto mt-6 leading-relaxed drop-shadow-md">
              Access an exclusive, hand-picked portfolio of the world's most exceptional architectural estates and private sanctuaries.
            </p>
          </div>

          {/* Floating Search Trigger & Magnetic CTA Button */}
          <div
            ref={searchBarRef}
            className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md"
          >
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full sm:flex-1 bg-white/90 dark:bg-zinc-900/90 text-on-surface hover:bg-white border border-white/20 rounded-full py-4 px-6 flex items-center gap-3 text-sm font-medium shadow-2xl backdrop-blur-md transition-all text-left outline-none cursor-pointer group"
            >
              <Search className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-on-surface-variant/75 flex-1">Search location, type, key...</span>
              <kbd className="hidden md:inline-flex items-center gap-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded px-1.5 py-0.5 text-[10px] text-on-surface-variant/80 font-sans">
                ⌘K
              </kbd>
            </button>

            <Magnetic range={50} strength={0.4}>
              <Link
                href="#properties"
                className="bg-primary text-on-primary font-semibold text-sm px-8 py-4 rounded-full hover:bg-primary-container shadow-xl shadow-primary/20 whitespace-nowrap inline-flex items-center gap-2 transition-all cursor-pointer border border-primary-container/20"
              >
                Explore Estates
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* Floating Scroll Indicator with bounce */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer"
          onClick={() => {
            const el = document.getElementById('properties');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-[10px] font-bold uppercase tracking-widest">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}
