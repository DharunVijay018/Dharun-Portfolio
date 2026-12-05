import type { Variants } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const CINEMA_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SECTION_VIEWPORT = {
  once: true,
  amount: 0.05,
} as const;

export const maskRevealVariants: Variants = {
  hidden: {
    y: '108%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.78,
      ease: CINEMA_EASE,
    },
  },
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EDITORIAL_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const lineExpandVariants: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
  },
  visible: {
    scaleX: 1,
    originX: 0,
    transition: {
      duration: 0.85,
      ease: CINEMA_EASE,
    },
  },
};

export const lineCenterExpandVariants: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0.5,
  },
  visible: {
    scaleX: 1,
    originX: 0.5,
    transition: {
      duration: 0.95,
      ease: CINEMA_EASE,
    },
  },
};

export const clipRevealVariants: Variants = {
  hidden: {
    clipPath: 'inset(0% 0% 14% 0%)',
    opacity: 0,
    y: 18,
    scale: 1.03,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: CINEMA_EASE,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.975,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: EDITORIAL_EASE,
    },
  },
};
