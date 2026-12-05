import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  LEARNINGS_DATA,
  PROFILE_DATA,
  SKILL_GROUPS,
  type SkillLevelTag,
} from '../data/portfolioData';
import { resolveAssetPath } from '../utils/assets';
import { CINEMA_EASE } from '../utils/motion';
import { scrollToSection } from '../utils/useSmoothScroll';
import { EditorialSectionHeader } from './EditorialSectionHeader';
import { ArrowRightIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

function getTagClassName(tag: SkillLevelTag): string {
  if (tag === 'Used in Project') return 'capability-row__tag capability-row__tag--project';
  if (tag === 'Learning') return 'capability-row__tag capability-row__tag--learning';
  return 'capability-row__tag';
}

export function PortraitSequence() {
  const sequenceRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const resolvedCutout = resolveAssetPath(PROFILE_DATA.heroCutoutAsset.path);

  const visibleGroups =
    selectedGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroupId);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
    return () => window.clearTimeout(timer);
  }, [selectedGroupId]);

  useEffect(() => {
    const root = sequenceRef.current;
    const viewportEl = viewportRef.current;
    const rigEl = rigRef.current;
    if (!root || !viewportEl || !rigEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // One continuous scroll-controlled camera pan over the SAME transparent cartoon avatar:
      // Page 2 (Face & Head) -> Page 3 (Chest & Shoulders) -> Page 4 (Torso & Waist) -> Page 5 (Lower Body)
      const mm = gsap.matchMedia();

      mm.add('(min-width: 901px)', () => {
        const getRigH = () => rigEl.offsetHeight || 660;
        const getWinH = () => viewportEl.clientHeight || 820;

        const aboutEl = document.getElementById('about');
        const skillsEl = document.getElementById('skills');
        const learningsEl = document.getElementById('learnings');
        const introEl = document.getElementById('introduction');

        const aboutTop = aboutEl?.offsetTop ?? 0;
        const skillsTop = skillsEl?.offsetTop ?? aboutTop + 550;
        const learningsTop = learningsEl?.offsetTop ?? skillsTop + 1400;
        const introTop = introEl?.offsetTop ?? learningsTop + 900;

        const d1 = Math.max(200, skillsTop - aboutTop);
        const d2 = Math.max(200, learningsTop - skillsTop);
        const d3 = Math.max(200, introTop - learningsTop);
        const totalSpan = d1 + d2 + d3;

        gsap.set(rigEl, {
          transformOrigin: '50% 0%',
          scale: 1.8,
          y: () => Math.round(getWinH() * 0.03),
          rotateY: -5,
        });

        const cameraTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${totalSpan}`,
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        cameraTl
          // Middle 1: Smoothly move down to reveal chest, blazer, tie, and crossed arms (scale: 1.45)
          .to(rigEl, {
            scale: 1.45,
            y: () => -Math.round(getRigH() * 0.36),
            rotateY: 5,
            duration: d1 / totalSpan,
            ease: 'none',
          })
          // Middle 2: Continue downward movement to reveal waist and upper trousers (scale: 1.2)
          .to(rigEl, {
            scale: 1.2,
            y: () => -Math.round(Math.max(96, getRigH() * 1.2 - getWinH() + 80)),
            rotateY: -4,
            duration: d2 / totalSpan,
            ease: 'none',
          })
          // Ending: Settle into a clean full-body/lower-body composition (scale: 1.0)
          .to(rigEl, {
            scale: 1.0,
            y: () => Math.max(16, Math.round((getWinH() - getRigH()) * 0.55)),
            rotateY: 0,
            duration: d3 / totalSpan,
            ease: 'none',
          });

        gsap.to('.story-camera-glow', {
          yPercent: 26,
          scale: 1.15,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        });

        // Desktop zigzag panels with gentle alternating horizontal motion
        const zigzagPanels = gsap.utils.toArray<HTMLElement>('.zigzag-panel');
        zigzagPanels.forEach((panel) => {
          const isRight = panel.dataset.align === 'right';
          gsap.from(panel, {
            x: isRight ? 34 : -34,
            y: 24,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 80%',
              once: true,
            },
          });
        });
      });

      mm.add('(max-width: 900px)', () => {
        gsap.fromTo(
          rigEl,
          { scale: 1.06, y: 6, transformOrigin: '50% 0%' },
          {
            scale: 1.0,
            y: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.story-camera-rail',
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 1.2,
            },
          }
        );

        const mobilePanels = gsap.utils.toArray<HTMLElement>('.zigzag-panel');
        mobilePanels.forEach((panel) => {
          gsap.from(panel, {
            y: 22,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
              once: true,
            },
          });
        });
      });

      gsap.from('.zigzag-connector__line', {
        scaleX: 0,
        transformOrigin: 'center center',
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.story-stages',
          start: 'top 78%',
          once: true,
        },
      });
    }, sequenceRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sequenceRef}
      id="story-sequence"
      className="story-sequence"
      aria-label="Profile, Skills, Learnings and Introduction"
    >
      <div className="story-sequence__grid">
        {/* LEFT VIEWPORT ANCHOR: Absolute Left Sticky Transparent Cartoon Avatar (Zero Card/Border/Caption) */}
        <aside className="story-camera-rail" aria-hidden="true">
          <div className="story-camera-sticky">
            <div className="story-camera-glow" />
            <div ref={viewportRef} className="story-camera-viewport">
              <div ref={rigRef} className="story-camera-rig">
                {resolvedCutout && (
                  <img
                    src={resolvedCutout}
                    alt=""
                    className="story-camera-img"
                    decoding="async"
                    loading="eager"
                    onLoad={() => ScrollTrigger.refresh()}
                  />
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT CANVAS: Maximum Practical Width + Zigzag Vertical Flow */}
        <div className="story-stages">
          {/* SCREEN 2: ABOUT ME (Zigzag Right) */}
          <div
            id="about"
            className="story-stage zigzag-panel zigzag-panel--right"
            data-align="right"
            aria-labelledby="about-heading"
          >
            <EditorialSectionHeader
              label="ABOUT ME"
              title="Engineering Perspective"
              headingId="about-heading"
              metaRight={`${PROFILE_DATA.education.currentYear} · B.E. CSE`}
            />

            <div className="story-card story-card--about">
              <p className="about-lead">{PROFILE_DATA.headline}</p>
              {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="zigzag-connector zigzag-connector--to-left" aria-hidden="true">
            <span className="zigzag-connector__line" />
          </div>

          {/* SCREEN 3: SKILLS (Zigzag Left) */}
          <div
            id="skills"
            className="story-stage zigzag-panel zigzag-panel--left"
            data-align="left"
            aria-labelledby="skills-heading"
          >
            <EditorialSectionHeader
              label="SKILLS"
              title="Foundations & Applied Tooling"
              subtitle="Verified academic coursework, active learning areas, and technologies integrated in personal project work."
              headingId="skills-heading"
              metaRight="Verified Stack"
            />

            <div className="story-card story-card--skills">
              <div
                className="capability-tabs"
                role="tablist"
                aria-label="Filter technical capabilities by category"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedGroupId === 'all'}
                  className={`capability-tab ${selectedGroupId === 'all' ? 'capability-tab--active' : ''}`}
                  onClick={() => setSelectedGroupId('all')}
                >
                  <span>All</span>
                  {selectedGroupId === 'all' && (
                    <motion.span
                      layoutId="capability-tab-indicator"
                      className="capability-tab__indicator"
                      transition={{ duration: 0.28, ease: CINEMA_EASE }}
                    />
                  )}
                </button>

                {SKILL_GROUPS.map((group) => {
                  const isActive = selectedGroupId === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`capability-tab ${isActive ? 'capability-tab--active' : ''}`}
                      onClick={() => setSelectedGroupId(group.id)}
                    >
                      <span>{group.title}</span>
                      {isActive && (
                        <motion.span
                          layoutId="capability-tab-indicator"
                          className="capability-tab__indicator"
                          transition={{ duration: 0.28, ease: CINEMA_EASE }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedGroupId}
                  className="capability-ledger"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: CINEMA_EASE }}
                >
                  {visibleGroups.map((group) => (
                    <div key={group.id} className="capability-band capability-band--compact">
                      <div className="capability-band__aside">
                        <h3 className="capability-band__title">{group.title}</h3>
                        <p className="capability-band__desc">{group.description}</p>
                      </div>

                      <ul className="capability-band__rows">
                        {group.items.map((item) => (
                          <li key={`${group.id}-${item.name}`} className="capability-row">
                            <div className="capability-row__main">
                              <span className="capability-row__dot" aria-hidden="true" />
                              <span className="capability-row__name">{item.name}</span>
                            </div>
                            <p className="capability-row__detail">{item.detail}</p>
                            <span className={getTagClassName(item.tag)}>{item.tag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="zigzag-connector zigzag-connector--to-right" aria-hidden="true">
            <span className="zigzag-connector__line" />
          </div>

          {/* SCREEN 4: MY LEARNINGS (Zigzag Right) */}
          <div
            id="learnings"
            className="story-stage zigzag-panel zigzag-panel--right"
            data-align="right"
            aria-labelledby="learnings-heading"
          >
            <EditorialSectionHeader
              label="MY LEARNINGS"
              title="From Fundamentals to Working Systems"
              headingId="learnings-heading"
              metaRight="Hands-On Path"
            />

            <div className="learnings-list">
              {LEARNINGS_DATA.map((entry) => (
                <article key={entry.id} className="learning-entry">
                  <div className="learning-entry__top">
                    <span className="mono-label mono-label--red">{entry.tag}</span>
                  </div>
                  <h3 className="learning-entry__title">{entry.title}</h3>
                  <p className="learning-entry__detail">{entry.detail}</p>
                  <div className="project-tech-row">
                    {entry.highlights.map((item) => (
                      <span key={item} className="project-tech-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="zigzag-connector zigzag-connector--to-left" aria-hidden="true">
            <span className="zigzag-connector__line" />
          </div>

          {/* SCREEN 5: ADDITIONAL PERSONAL INTRODUCTION (Zigzag Left) */}
          <div
            id="introduction"
            className="story-stage zigzag-panel zigzag-panel--left"
            data-align="left"
            aria-labelledby="introduction-heading"
          >
            <EditorialSectionHeader
              label="PERSONAL INTRODUCTION"
              title="Academic & Developer Profile"
              headingId="introduction-heading"
              metaRight="Chennai · India"
            />

            <div className="education-ledger">
              <div className="education-ledger__header">
                <span className="mono-label">Verified Academic Profile</span>
                <span className="mono-label mono-label--red">
                  {PROFILE_DATA.education.currentYear}
                </span>
              </div>
              <div className="education-ledger__rows">
                <div className="education-ledger__row">
                  <span className="education-ledger__label">Name</span>
                  <span className="education-ledger__value">{PROFILE_DATA.education.name}</span>
                </div>
                <div className="education-ledger__row">
                  <span className="education-ledger__label">Academic Year</span>
                  <span className="education-ledger__value">
                    {PROFILE_DATA.education.currentYear}
                  </span>
                </div>
                <div className="education-ledger__row">
                  <span className="education-ledger__label">Department</span>
                  <span className="education-ledger__value">
                    {PROFILE_DATA.education.department}
                  </span>
                </div>
                <div className="education-ledger__row">
                  <span className="education-ledger__label">Institution</span>
                  <span className="education-ledger__value">{PROFILE_DATA.education.college}</span>
                </div>
                <div className="education-ledger__row">
                  <span className="education-ledger__label">Program</span>
                  <span className="education-ledger__value">{PROFILE_DATA.education.degree}</span>
                </div>
              </div>
            </div>

            <div className="story-intro-cta">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
              >
                <span>Continue to Selected Projects</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
