'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimation } from '@/components/providers/AnimationProvider';

const storySlides = [
  {
    num: '01',
    title: 'The Architectural Vision',
    desc: "We believe that structure is fine art. Every estate in our portfolio is selected for its structural courage, spatial clarity, and organic integration with its natural environment. We connect you with designs that don't just occupy space, but elevate it.",
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '02',
    title: 'Discreet Advisory',
    desc: 'Exclusivity requires absolute privacy. Our elite team of global advisors offers data-driven investment analysis and quiet advocacy for buyers and sellers in the luxury market. From private showings to closing, your peace of mind is our blueprint.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '03',
    title: 'The Luxury Benchmark',
    desc: 'Modern luxury is silent. It lives in the textures of hand-honed travertine, the precision of cantilevered concrete, the warmth of sustainable cedar wood, and the glow of infinite horizons. Discover residences built to transcend generations.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
  },
];

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useAnimation();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Create a timeline driven by scroll scrub
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '+=200%', // 3x the viewport scroll height
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // 2. Animate the right-side images and left-side texts
      // Note: First slide is visible initially, so we animate the transition to slides 2 and 3.
      
      // Transition from Slide 1 to Slide 2
      tl.to('.story-img-1', { opacity: 0, scale: 0.9, duration: 1 })
        .to('.story-text-1', { opacity: 0, y: -20, duration: 1 }, '<')
        .fromTo('.story-img-2', { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 1 }, '-=0.5')
        .fromTo('.story-text-2', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, '<')
        
      // Transition from Slide 2 to Slide 3
      tl.to('.story-img-2', { opacity: 0, scale: 0.9, duration: 1 })
        .to('.story-text-2', { opacity: 0, y: -20, duration: 1 }, '<')
        .fromTo('.story-img-3', { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 1 }, '-=0.5')
        .fromTo('.story-text-3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, '<');
        
    }, triggerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div id="story" ref={triggerRef} className="relative w-full bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
      {/* 300vh relative container for pinning layout */}
      <div className="h-screen w-full flex flex-col lg:flex-row max-w-[1280px] mx-auto px-5 md:px-16 items-center justify-between gap-12 lg:gap-24">
        
        {/* Left Side: Pinned/Crossfading Text blocks */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center relative h-[300px] lg:h-[400px]">
          {storySlides.map((slide, idx) => (
            <div
              key={slide.num}
              className={`absolute inset-0 flex flex-col justify-center transition-all ${
                idx === 0
                  ? 'story-text-1 opacity-100 z-10'
                  : idx === 1
                  ? 'story-text-2 opacity-0 z-0'
                  : 'story-text-3 opacity-0 z-0'
              } ${reducedMotion ? 'relative !opacity-100 !transform-none mb-12' : ''}`}
            >
              <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">
                {slide.num} / Philosophy
              </span>
              <h2 className="font-extrabold text-3xl md:text-5xl text-on-surface tracking-tight mb-6">
                {slide.title}
              </h2>
              <p className="text-on-surface-variant text-base md:text-lg leading-relaxed max-w-lg">
                {slide.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Right Side: Pinned/Crossfading Images */}
        <div className={`w-full lg:w-1/2 relative h-[350px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl ${
          reducedMotion ? 'flex flex-col gap-6 !h-auto !shadow-none' : ''
        }`}>
          {storySlides.map((slide, idx) => (
            <div
              key={slide.num}
              className={`absolute inset-0 w-full h-full overflow-hidden ${
                idx === 0
                  ? 'story-img-1 opacity-100 z-10'
                  : idx === 1
                  ? 'story-img-2 opacity-0 z-0'
                  : 'story-img-3 opacity-0 z-0'
              } ${reducedMotion ? 'relative !opacity-100 h-[250px] rounded-2xl mb-4' : ''}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
