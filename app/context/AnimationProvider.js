'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, createContext, useContext, useEffect } from 'react';

// Create context for animation
const AnimationContext = createContext();

// Custom hook to check if element is in view
const useElementInView = (options = {}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: true,
    margin: "-50px",
    amount: 0.3,
    ...options 
  });
  return { ref, isInView };
};

// Animated component that wraps all children
const AutoAnimate = ({ children, delay = 0, className = "" }) => {
  const { ref, isInView } = useElementInView();
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ 
        duration: 0.6, 
        ease: "easeOut",
        delay: delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Stagger container for multiple items
const AutoStagger = ({ children, className = "", staggerDelay = 0.1 }) => {
  const { ref, isInView } = useElementInView();
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Stagger item
const AutoStaggerItem = ({ children, className = "" }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Main provider component
export const AnimationProvider = ({ children }) => {
  return (
    <AnimationContext.Provider value={{ AutoAnimate, AutoStagger, AutoStaggerItem }}>
      {children}
    </AnimationContext.Provider>
  );
};

// Hook to use animation components
export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within AnimationProvider');
  }
  return context;
};