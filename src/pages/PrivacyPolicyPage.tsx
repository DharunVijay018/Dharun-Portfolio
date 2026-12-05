import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE_DATA, SITE_CONFIG } from '../data/portfolioData';
import { ArrowRightIcon } from '../components/Icons';

export function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = `Privacy Policy | ${PROFILE_DATA.name}`;
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <section className="legal-page" aria-labelledby="privacy-heading">
      <div className="container">
        <header className="legal-header">
          <span className="mono-label mono-label--red">Legal // Privacy Policy</span>
          <h1 id="privacy-heading" className="legal-title">
            Privacy Policy
          </h1>
          <p className="mono-label">
            Owner: {PROFILE_DATA.name} &mdash; Last Updated: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <div className="legal-content">
          <section className="legal-section">
            <h2>Scope &amp; Website Nature</h2>
            <p>
              This website is a static personal developer portfolio operated by {PROFILE_DATA.name}{' '}
              to present academic background, technical skills, software projects, and contact
              information.
            </p>
          </section>

          <section className="legal-section">
            <h2>Data Collection &amp; Forms</h2>
            <p>
              This application does not include user accounts, login systems, or an interactive
              contact form backend. As a result, no personal form submissions are collected, stored,
              or processed by this website itself.
            </p>
            <p>
              If you choose to initiate contact via direct email or telephone links, your email
              client or carrier handles that communication directly.
            </p>
          </section>

          <section className="legal-section">
            <h2>Cookies &amp; Analytics</h2>
            <p>
              This portfolio codebase does not integrate third-party analytics trackers,
              advertising networks, or tracking cookies.
            </p>
          </section>

          <section className="legal-section">
            <h2>Third-Party Services &amp; Hosting</h2>
            <ul>
              <li>
                <strong>Typography Delivery:</strong> Web fonts (Syne, DM Sans, and JetBrains
                Mono) are requested from Google Fonts (<code>fonts.googleapis.com</code> and{' '}
                <code>fonts.gstatic.com</code>), which receives standard HTTP request metadata such
                as your IP address and user-agent string when loading font files.
              </li>
              <li>
                <strong>Static Hosting Logs:</strong> Depending on the hosting provider used to
                serve this static site, standard server access logs (such as IP addresses, request
                timestamps, and requested paths) may be recorded by that provider for operational
                reliability and security.
              </li>
              <li>
                <strong>External Links:</strong> Links to GitHub, LinkedIn, and external project
                demonstrations leave this site and are subject to the privacy practices of those
                respective platforms.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Contact Regarding Privacy</h2>
            <p>
              For questions about this Privacy Policy, please reach out via{' '}
              <a
                href={`mailto:${PROFILE_DATA.contact.email}`}
                style={{ color: 'var(--accent-red)', textDecoration: 'underline' }}
              >
                {PROFILE_DATA.contact.email}
              </a>{' '}
              or the{' '}
              <Link to="/#contact" style={{ color: 'var(--accent-red)', textDecoration: 'underline' }}>
                Contact section
              </Link>
              .
            </p>
          </section>

          <div>
            <Link to="/" className="btn btn-secondary">
              <span>Return to Portfolio</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
