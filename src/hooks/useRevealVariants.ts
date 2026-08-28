import type { Variants } from 'motion/react';
import { useReducedMotion } from './useReducedMotion';

const EASE_SILK = [0.22, 1, 0.36, 1] as const;

export function useRevealVariants(): { container: Variants; item: Variants } {
  const shouldReduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.7, ease: EASE_SILK },
    },
  };

  return { container, item };
}
