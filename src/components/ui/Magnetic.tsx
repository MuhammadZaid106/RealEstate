'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useAnimation } from '@/components/providers/AnimationProvider';

interface MagneticProps {
  children: React.ReactElement;
  range?: number;     // Range of magnetic pull
  strength?: number;  // Intensity of the pull
}

export default function Magnetic({ children, range = 60, strength = 0.35 }: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useAnimation();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    
    // Find the target child element to apply the translation (usually the first child)
    const child = container.querySelector('.magnetic-child') || container.children[0];
    if (!child) return;

    // Use gsap.quickTo for high-performance, lag-free mouse interpolation
    const xTo = gsap.quickTo(child, 'x', { duration: 0.8, ease: 'power3.out' });
    const yTo = gsap.quickTo(child, 'y', { duration: 0.8, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = container.getBoundingClientRect();

      // Calculate relative distance from the center of the element
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;

      // Distance formula to check if the mouse is within the active magnetic boundary
      const distance = Math.hypot(distanceX, distanceY);

      if (distance < range) {
        // Pull the element towards the cursor
        xTo(distanceX * strength);
        yTo(distanceY * strength);
      } else {
        // Return element back to center if cursor is outside range
        xTo(0);
        yTo(0);
      }
    };

    const handleMouseLeave = () => {
      // Instantly return to center on mouse leave
      xTo(0);
      yTo(0);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [reducedMotion, range, strength]);

  // Wrap the children in a container to capture events
  return (
    <div ref={containerRef} className="inline-block">
      {React.cloneElement(children as React.ReactElement<any>, {
        className: `${(children.props as any).className || ''} magnetic-child`,
      })}
    </div>
  );
}
