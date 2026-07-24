'use client';

import { useEffect } from 'react';

const DebugAnimator = () => {
  useEffect(() => {
    console.log('🔍 DEBUG: Animator mounted');
    console.log('🔍 DEBUG: Body classes:', document.body.className);
    
    // Force show all content first
    document.querySelectorAll('*').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    setTimeout(() => {
      document.body.classList.add('js-ready');
      console.log('🔍 DEBUG: js-ready class added');
      
      // Simple animation - just fade in sections
      const sections = document.querySelectorAll('section, main > div');
      console.log('🔍 DEBUG: Found sections:', sections.length);
      
      sections.forEach((section, index) => {
        section.style.transition = 'all 0.8s ease-out';
        section.style.transitionDelay = (index * 0.2) + 's';
        console.log('🔍 DEBUG: Animating section', index, section);
      });
    }, 1000);
  }, []);

  return null;
};
export default DebugAnimator;