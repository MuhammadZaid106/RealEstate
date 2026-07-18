'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimationContextProps {
  reducedMotion: boolean;
  lenis: Lenis | null;
}

const AnimationContext = createContext<AnimationContextProps>({
  reducedMotion: false,
  lenis: null,
});

export const useAnimation = () => useContext(AnimationContext);

export default function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    // 1. Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleQueryChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleQueryChange);

    // 2. Initialize Lenis (Only if user does NOT prefer reduced motion)
    let lenis: Lenis | null = null;
    
    if (!mediaQuery.matches) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom premium feel easing curves
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });

      setLenisInstance(lenis);

      // Connect Lenis scroll updates to GSAP's ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      // Add Lenis RAF loop to GSAP's ticker to sync their rendering loops
      const gsapTickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      
      gsap.ticker.add(gsapTickerCallback);

      // Fix ScrollTrigger default lagging issues on page reload
      ScrollTrigger.clearScrollMemory();
      window.history.scrollRestoration = 'manual';
    }

    // Cleanup on unmount
    return () => {
      mediaQuery.removeEventListener('change', handleQueryChange);
      if (lenis) {
        gsap.ticker.remove(() => {});
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <AnimationContext.Provider value={{ reducedMotion, lenis: lenisInstance }}>
      {children}
    </AnimationContext.Provider>
  );
}
