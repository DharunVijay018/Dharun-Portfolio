import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { scrollToSection } from '../utils/useSmoothScroll';
import { NAV_ITEMS } from './Navbar';

export function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <nav className="scroll-rail" aria-label="Section navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`scroll-rail__item ${isActive ? 'scroll-rail__item--active' : ''}`}
              aria-label={`Jump to ${item.label}`}
              aria-current={isActive ? 'location' : undefined}
              title={item.label}
            >
              <span className="scroll-rail__label">{item.label}</span>
              <span className="scroll-rail__dot" aria-hidden="true" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
