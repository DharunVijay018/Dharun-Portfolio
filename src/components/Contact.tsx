import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE_DATA } from '../data/portfolioData';
import { EditorialSectionHeader } from './EditorialSectionHeader';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const { contact } = PROFILE_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.contact-monument',
          start: 'top 80%',
          once: true,
        },
      });

      tl.from('.contact-monument__headline', {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })
        .from(
          '.contact-monument__rule',
          { scaleX: 0, transformOrigin: 'center center', duration: 0.9, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          '.contact-monument__diamond',
          { scale: 0, rotation: 180, duration: 0.6, ease: 'back.out(1.7)' },
          '-=0.45'
        )
        .from('.contact-grid > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.4');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-shell contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <EditorialSectionHeader
          label="CONTACT"
          title="Connect & Collaborate"
          headingId="contact-heading"
          metaRight="Open to Opportunities"
        />

        {/* Centered Closing Scene inspired by the video finale */}
        <div className="contact-monument">
          <div className="contact-monument__headline-mask">
            <p className="contact-monument__headline">Let&apos;s build something meaningful.</p>
          </div>

          <span className="mono-label mono-label--red">
            {PROFILE_DATA.displayName} &mdash; 2026
          </span>

          <div className="contact-monument__rule-wrap" aria-hidden="true">
            <div className="contact-monument__rule" />
            <span className="contact-monument__diamond" />
          </div>
        </div>

        <div className="contact-grid">
          <div>
            <p className="contact-sub">
              Open to software engineering internships, technical discussions, and project
              collaborations. Reach out directly through any verified channel below.
            </p>
            <div className="placeholder-callout">
              <span className="placeholder-callout__tag">Direct Channels</span>
              <span>
                Static portfolio with direct email, telephone, GitHub, and LinkedIn links for
                dependable communication.
              </span>
            </div>
          </div>

          <div className="contact-channels">
            <div className="contact-row">
              <div className="contact-row__info">
                <span className="contact-row__label">Name</span>
                <span className="contact-row__value">{PROFILE_DATA.name}</span>
              </div>
              <span className="mono-label mono-label--red">Developer</span>
            </div>

            <div className="contact-row">
              <div className="contact-row__info">
                <span className="contact-row__label">Email</span>
                <a href={`mailto:${contact.email}`} className="contact-row__value contact-row__link">
                  {contact.email}
                </a>
              </div>
              <div className="contact-row__actions">
                <a href={`mailto:${contact.email}`} className="btn btn-primary">
                  <MailIcon />
                  <span>Email</span>
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row__info">
                <span className="contact-row__label">Phone</span>
                <a href={contact.phoneHref} className="contact-row__value contact-row__link">
                  {contact.phone}
                </a>
              </div>
              <div className="contact-row__actions">
                <a href={contact.phoneHref} className="btn btn-secondary">
                  <PhoneIcon />
                  <span>Call</span>
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row__info">
                <span className="contact-row__label">GitHub</span>
                <span className="contact-row__value">github.com/{contact.githubHandle}</span>
              </div>
              <div className="contact-row__actions">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHubIcon />
                  <span>Profile</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row__info">
                <span className="contact-row__label">LinkedIn</span>
                <span className="contact-row__value">{contact.linkedinLabel}</span>
              </div>
              <div className="contact-row__actions">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <LinkedInIcon />
                  <span>Profile</span>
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
