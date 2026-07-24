'use client';

import { useEffect } from 'react';

import { usePathname } from 'next/navigation';
const ScrollAnimation = () => {
    const pathname = usePathname();
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '-50px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Auto-select elements to animate
    const selectors = [
      'section',
      'div.bg-\\[\\#102925\\]', // Green background sections
      'div.bg-white',
      'div.bg-\\[\\#F1F1F1\\]', // Gray background
      'div.max-w-\\[1440px\\]', // Container divs
      'div.rounded-\\[20px\\]', // Rounded containers
      'div.rounded-2xl',
      'div.rounded-3xl'
    ];

    selectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (!el.classList.contains('scroll-fade-in')) {
          el.classList.add('scroll-fade-in');
          observer.observe(el);
        }
      });
    });

    // Also animate direct children of main containers
    const mainContainers = document.querySelectorAll('div.max-w-\\[1440px\\]');
    mainContainers.forEach(container => {
      const children = container.children;
      Array.from(children).forEach((child, index) => {
        if (!child.classList.contains('scroll-fade-in')) {
          child.classList.add('scroll-fade-in');
          observer.observe(child);
        }
      });
    });
/*
    return () => {
      const allElements = document.querySelectorAll('.scroll-fade-in');
      allElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return null;
};
*/
    return () => {
      observer.disconnect();
    };
  }, [pathname]); // This ensures reset on every page change

  return null;
};
export default ScrollAnimation;
/*
// components/AnimateWrapper.js
'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const AnimateWrapper = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Reset all animations when page changes
    const resetAnimations = () => {
      const animatedElements = document.querySelectorAll('.scroll-fade-in');
      animatedElements.forEach(el => {
        el.classList.remove('animate');
      });
    };

    resetAnimations();

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Auto-select elements to animate
    const selectors = [
      'section',


    
      'div.max-w-\\[1440px\\]',
      'div.rounded-\\[20px\\]',
      'div.rounded-2xl',
      'div.rounded-3xl',
      // Card selectors
      'div.shadow-lg',
      'div.shadow-xl',
      'div.shadow-md',
      'div.border',
      'div.rounded-lg'
    ];

    selectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (!el.classList.contains('scroll-fade-in')) {
          el.classList.add('scroll-fade-in');
          observer.observe(el);
        }
      });
    });

    // Also animate direct children of main containers
    const mainContainers = document.querySelectorAll('div.max-w-\\[1440px\\]');
    mainContainers.forEach(container => {
      const children = container.children;
      Array.from(children).forEach((child) => {
        if (!child.classList.contains('scroll-fade-in')) {
          child.classList.add('scroll-fade-in');
          observer.observe(child);
        }
      });
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]); // This ensures reset on every page change

  return null;
};

export default AnimateWrapper;
*/