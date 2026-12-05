import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE_DATA, SITE_CONFIG } from '../data/portfolioData';
import { ArrowRightIcon } from '../components/Icons';

export function TermsPage() {
  useEffect(() => {
    document.title = `Terms and Conditions | ${PROFILE_DATA.name}`;
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <section className="legal-page" aria-labelledby="terms-heading">
      <div className="container">
        <header className="legal-header">
          <span className="mono-label mono-label--red">Legal // Terms of Use</span>
          <h1 id="terms-heading" className="legal-title">
            Terms and Conditions
          </h1>
          <p className="mono-label">
            Owner: {PROFILE_DATA.name} &mdash; Last Updated: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <div className="legal-content">
          <section className="legal-section">
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and browsing this personal portfolio website, you agree to these Terms
              and Conditions. This site is provided solely for informational, recruitment, and
              professional evaluation purposes.
            </p>
          </section>

          <section className="legal-section">
            <h2>Intellectual Property</h2>
            <p>
              Unless otherwise stated, the written content, layout, original branding graphics (such
              as the DV monogram), and project showcase materials presented on this site belong to{' '}
              {PROFILE_DATA.name}. Public open-source project repositories, where linked, remain
              subject to their respective repository licenses.
            </p>
          </section>

          <section className="legal-section">
            <h2>Private Project Showcases</h2>
            <p>
              Certain featured works, including J.A.R.V.I.S., are presented strictly as private
              technical showcases. No source code license, API access, or redistribution right is
              granted through their inclusion on this website.
            </p>
          </section>

          <section className="legal-section">
            <h2>External Links &amp; Demonstrations</h2>
            <p>
              This portfolio may contain links to third-party platforms (such as GitHub and
              LinkedIn) and hosted project demonstrations. {PROFILE_DATA.name} is not responsible
              for the availability, uptime, or content of external websites.
            </p>
          </section>

          <section className="legal-section">
            <h2>Disclaimer</h2>
            <p>
              The information on this website is provided on an &ldquo;as is&rdquo; basis without
              warranties of any kind. Content, project documentation, and links may be updated or
              modified at any time without prior notice.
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
