import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TABLE_TENNIS_DATA } from '../data/portfolioData';
import { resolveAssetPath } from '../utils/assets';
import { EditorialSectionHeader } from './EditorialSectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function TableTennis() {
  const sectionRef = useRef<HTMLElement>(null);
  const resolvedPhoto = resolveAssetPath(TABLE_TENNIS_DATA.actionAsset.path);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.tt-copy > *', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tt-layout',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.tt-media-frame', {
        clipPath: 'inset(10% 0% 10% 0%)',
        scale: 1.04,
        opacity: 0,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tt-layout',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.to('.tt-media-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="table-tennis"
      className="section-shell tt-section"
      aria-labelledby="table-tennis-heading"
    >
      <div className="container">
        <EditorialSectionHeader
          label={TABLE_TENNIS_DATA.label}
          title={TABLE_TENNIS_DATA.headline}
          headingId="table-tennis-heading"
          metaRight="10 Years · National Level"
        />

        <div className="tt-layout">
          <div className="tt-copy">
            <span className="mono-label mono-label--red">Athletic Discipline</span>
            <p className="tt-statement">{TABLE_TENNIS_DATA.statement}</p>
            <div className="editorial-divider" aria-hidden="true" />
          </div>

          <div className="tt-media-wrap">
            <div className="tt-media-frame">
              <div className="tt-media-parallax">
                {resolvedPhoto && (
                  <img
                    src={resolvedPhoto}
                    alt={TABLE_TENNIS_DATA.actionAsset.alt}
                    className="tt-action-img"
                    decoding="async"
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
