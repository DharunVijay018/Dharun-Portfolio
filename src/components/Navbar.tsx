import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE_DATA } from '../data/portfolioData';
import { CINEMA_EASE } from '../utils/motion';
import { scrollToSection, scrollToTop } from '../utils/useSmoothScroll';
import { ArrowRightIcon, CloseIcon } from './Icons';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'learnings', label: 'Learnings' },
  { id: 'projects', label: 'Work' },
  { id: 'table-tennis', label: 'Table Tennis' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      setActiveId('');
      return;
    }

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
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHomePage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHomePage) {
      navigate(`/#${sectionId}`);
      return;
    }

    scrollToSection(sectionId);
    setActiveId(sectionId);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link
            to="/"
            className="brand-mark"
            aria-label={`${PROFILE_DATA.name} — Return to top`}
            onClick={(e) => {
              if (isHomePage) {
                e.preventDefault();
                scrollToTop();
              }
            }}
          >
            <span className="brand-mark__badge" aria-hidden="true">
              {PROFILE_DATA.shortMonogram}
            </span>
            <span className="brand-mark__text">
              <span className="brand-mark__name">{PROFILE_DATA.name}</span>
              <span className="brand-mark__sub">Software Developer</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = isHomePage && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionNav(item.id);
                  }}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="nav-link__indicator"
                      transition={{ duration: 0.28, ease: CINEMA_EASE }}
                    />
                  )}
                </a>
              );
            })}
            <span className="nav-year-pill" aria-hidden="true">
              2026
            </span>
          </nav>

          <button
            type="button"
            className={`nav-mobile-toggle ${mobileOpen ? 'nav-mobile-toggle--open' : ''}`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="nav-hamburger" aria-hidden="true">
              <span className="nav-hamburger__bar nav-hamburger__bar--top" />
              <span className="nav-hamburger__bar nav-hamburger__bar--mid" />
              <span className="nav-hamburger__bar nav-hamburger__bar--bot" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="nav-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: CINEMA_EASE }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              className="nav-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="nav-mobile-drawer__head">
                <span className="mono-label mono-label--red">Site Index</span>
                <button
                  type="button"
                  className="nav-mobile-close"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <CloseIcon />
                </button>
              </div>

              <ul className="nav-mobile-list">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = isHomePage && activeId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      className="nav-mobile-item"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.14 + 0.06 * idx, ease: CINEMA_EASE }}
                    >
                      <a
                        href={`/#${item.id}`}
                        className={`nav-mobile-link ${isActive ? 'nav-mobile-link--active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSectionNav(item.id);
                        }}
                      >
                        <span>{item.label}</span>
                        <ArrowRightIcon />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="nav-mobile-drawer__footer">
                <span className="mono-label">Connect</span>
                <div className="nav-mobile-drawer__links">
                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}`}
                    className="mono-label mono-label--red"
                  >
                    Email ↗
                  </a>
                  <a
                    href={PROFILE_DATA.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE_DATA.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
