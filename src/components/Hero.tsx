import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE_DATA } from '../data/portfolioData';
import { resolveAssetPath } from '../utils/assets';
import { scrollToSection } from '../utils/useSmoothScroll';
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TOKENS = [
  'DHARUN VIJAY',
  'SOFTWARE DEVELOPER',
  'CSE STUDENT',
  'DHARUN VIJAY',
  'SOFTWARE DEVELOPER',
  'CSE STUDENT',
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const resolvedHeroVideo = resolveAssetPath(PROFILE_DATA.heroLoopVideoPath);
  const resolvedTurntablePortrait = resolveAssetPath(PROFILE_DATA.heroTurntableCutoutAsset.path);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Timeless, seamless infinite 2.5D turntable-style rotation (-14deg to +14deg, independent of scrolling)
      gsap.fromTo(
        '.hero-3d-cutout-pivot',
        { rotateY: -14 },
        {
          rotateY: 14,
          duration: 7.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      // Subtle elevation tilt on dedicated inner layer to avoid overwriting pivot's rotateY tween
      gsap.fromTo(
        '.hero-3d-tilt-wrap',
        { rotateX: -1.6 },
        {
          rotateX: 1.8,
          duration: 9.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.fromTo(
        '.hero-3d-cutout-float',
        { y: 4 },
        {
          y: -6,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      // Counter-parallax keylight & depth shadow reacting across 2.5D Z-planes
      gsap.fromTo(
        '.hero-3d-rim',
        { x: 18, opacity: 0.72 },
        {
          x: -18,
          opacity: 0.96,
          duration: 7.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.fromTo(
        '.hero-3d-backlight',
        { scale: 0.94, opacity: 0.75 },
        {
          scale: 1.06,
          opacity: 1,
          duration: 5.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      // Continuous infinite 360° concentric orbital turntable rings beneath the platform
      gsap.to('.hero__ring-outer', {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
      gsap.to('.hero__ring-inner', {
        rotation: -360,
        duration: 26,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      // Opening entrance
      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      introTl
        .from('.hero__topline-rule', { scaleX: 0, duration: 0.85, transformOrigin: 'left center' }, 0.04)
        .from('.hero__display-line', { yPercent: 105, duration: 0.9, stagger: 0.1 }, 0.06)
        .from(
          '.hero-3d-stage',
          {
            y: 34,
            scale: 0.95,
            opacity: 0,
            duration: 1.05,
          },
          0.1
        )
        .from('.hero__marquee-band', { opacity: 0, duration: 0.85 }, 0.2)
        .from('.hero__turntable-rings', { opacity: 0, scale: 0.92, duration: 0.95 }, 0.18)
        .from('.hero__bottom-rule', { scaleX: 0, duration: 0.9, transformOrigin: 'left center' }, 0.28)
        .from('.hero__bottom-grid > *', { y: 18, opacity: 0, duration: 0.75, stagger: 0.08 }, 0.34);

      // Subtle scroll exit parallax on secondary hero layers
      gsap.to('.hero-3d-stage', {
        yPercent: -10,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });

      gsap.to('.hero__marquee-band', {
        yPercent: -24,
        xPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });

      gsap.to('.hero__backdrop-type', {
        yPercent: -16,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });

      gsap.to('.hero__turntable-rings', {
        yPercent: -8,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
    }, heroRef);

    // Subtle desktop pointer parallax on dedicated wrapper so continuous turntable rotation never interrupts
    let removePointerListeners: (() => void) | undefined;
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const mouseLayer = root.querySelector<HTMLElement>('.hero-3d-mouse-parallax');

    if (isDesktopPointer && mouseLayer) {
      const quickX = gsap.quickTo(mouseLayer, 'x', { duration: 0.6, ease: 'power3.out' });
      const quickY = gsap.quickTo(mouseLayer, 'y', { duration: 0.6, ease: 'power3.out' });
      const quickRotY = gsap.quickTo(mouseLayer, 'rotateY', { duration: 0.75, ease: 'power3.out' });
      const quickRotX = gsap.quickTo(mouseLayer, 'rotateX', { duration: 0.75, ease: 'power3.out' });

      const onPointerMove = (e: PointerEvent) => {
        const rect = root.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        quickX(nx * 14);
        quickY(ny * 10);
        quickRotY(nx * 5);
        quickRotX(-ny * 4);
      };

      const onPointerLeave = () => {
        quickX(0);
        quickY(0);
        quickRotY(0);
        quickRotX(0);
      };

      root.addEventListener('pointermove', onPointerMove);
      root.addEventListener('pointerleave', onPointerLeave);
      removePointerListeners = () => {
        root.removeEventListener('pointermove', onPointerMove);
        root.removeEventListener('pointerleave', onPointerLeave);
      };
    }

    return () => {
      removePointerListeners?.();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero" aria-label="Introduction">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__radial-vignette" aria-hidden="true" />

      {resolvedHeroVideo && (
        <video
          className="hero__bg-video"
          src={resolvedHeroVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
      )}

      <div className="hero__accent-bar" aria-hidden="true" />

      {/* Top Minimal Header Strip */}
      <div className="container hero__topline-wrap">
        <div className="hero__topline">
          <span className="hero__kicker">
            <span className="hero__kicker-dot" aria-hidden="true" />
            <span>INTRODUCTION</span>
          </span>
          <span className="hero__topline-role">{PROFILE_DATA.designation}</span>
        </div>
        <div className="hero__topline-rule" aria-hidden="true" />
      </div>

      {/* Layered 2.5D Hero Stage (Original Studio Turntable Portrait Cutout, Zero Borders/Captions) */}
      <div className="hero__stage">
        <div className="hero__backdrop-type" aria-hidden="true">
          <div className="hero__display-mask">
            <span className="hero__display-line">DHARUN</span>
          </div>
          <div className="hero__display-mask">
            <span className="hero__display-line hero__display-line--accent">VIJAY</span>
          </div>
        </div>

        <div className="hero__marquee-band" aria-hidden="true">
          <div className="hero__marquee-track">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="hero__marquee-group">
                {MARQUEE_TOKENS.map((token, idx) => (
                  <span key={`${loopIndex}-${idx}`} className="hero__marquee-item">
                    <span>{token}</span>
                    <span className="hero__marquee-sep">&mdash;</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="hero__turntable-rings" aria-hidden="true">
          <svg className="hero__rings-svg" viewBox="0 0 640 240" fill="none">
            <g className="hero__ring-outer">
              <ellipse
                cx="320"
                cy="120"
                rx="300"
                ry="88"
                stroke="rgba(242, 240, 234, 0.22)"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
            </g>
            <g className="hero__ring-inner">
              <ellipse
                cx="320"
                cy="120"
                rx="242"
                ry="66"
                stroke="rgba(224, 68, 61, 0.62)"
                strokeWidth="1.25"
                strokeDasharray="18 12"
              />
            </g>
            <ellipse
              cx="320"
              cy="120"
              rx="185"
              ry="48"
              stroke="rgba(242, 240, 234, 0.14)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="container hero__portrait-container">
          <div className="hero-3d-stage hero-3d-stage--turntable">
            <div className="hero-3d-backlight" aria-hidden="true" />
            <div className="hero-3d-mouse-parallax">
              <div className="hero-3d-cutout-float hero-3d-cutout-float--turntable">
                <div className="hero-3d-cutout-pivot">
                  <div className="hero-3d-tilt-wrap">
                    <div className="hero-3d-rim" aria-hidden="true" />
                    {resolvedTurntablePortrait && (
                      <img
                        src={resolvedTurntablePortrait}
                        alt={PROFILE_DATA.heroTurntableCutoutAsset.alt}
                        className="hero-cutout-img"
                        decoding="async"
                        loading="eager"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-3d-floor-shadow hero-3d-floor-shadow--turntable" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Bottom Editorial Anchor */}
      <div className="container hero__bottom">
        <div className="hero__bottom-rule" aria-hidden="true" />

        <div className="hero__bottom-grid">
          <div className="hero__identity-col">
            <h1 className="hero__sr-h1">
              {PROFILE_DATA.name} — Software Developer and Computer Science Engineering Student
            </h1>
            <p className="hero__headline" aria-hidden="true">
              Software Developer <span className="hero__headline-accent">&amp;</span> CSE Student
            </p>
            <ul className="hero__descriptor-list">
              <li>Sri Sairam Engineering College, Chennai</li>
              <li>Independent Web &amp; Desktop Systems</li>
            </ul>
          </div>

          <div className="hero__intro-col">
            <p className="hero__intro">{PROFILE_DATA.heroIntro}</p>

            <div className="hero__controls-row">
              <div className="hero__actions">
                <a
                  href="#projects"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('projects');
                  }}
                >
                  <span>Selected Work</span>
                  <ArrowRightIcon />
                </a>

                <a
                  href="#about"
                  className="btn btn-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                >
                  <span>Explore Profile</span>
                </a>
              </div>

              <div className="hero__social-row">
                <a
                  href={PROFILE_DATA.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>

                <a
                  href={PROFILE_DATA.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
