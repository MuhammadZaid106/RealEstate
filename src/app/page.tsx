import React from 'react';
import AnimationProvider from '@/components/providers/AnimationProvider';
import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import CategoryShowcase from '@/components/sections/CategoryShowcase';
import StorySection from '@/components/sections/StorySection';
import Footer from '@/components/sections/Footer';
import SearchPalette from '@/components/search/SearchPalette';
import CartDrawer from '@/components/cart/CartDrawer';

export default function Home() {
  return (
    <AnimationProvider>
      <div className="flex flex-col min-h-screen">
        {/* Global Nav Bar */}
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <Hero />

          {/* Curated Grid & sticky filter bar */}
          <CategoryShowcase />

          {/* Storytelling scroll sequence */}
          <StorySection />
        </main>

        {/* Global Footer & Newsletter Validation Form */}
        <Footer />

        {/* Modal Overlays */}
        <SearchPalette />
        <CartDrawer />
      </div>
    </AnimationProvider>
  );
}
