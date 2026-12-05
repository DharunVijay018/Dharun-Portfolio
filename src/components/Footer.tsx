import { Link } from 'react-router-dom';
import { PROFILE_DATA } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-identity__name">{PROFILE_DATA.name}</p>
            <p className="footer-identity__role">
              {PROFILE_DATA.designation} &middot; {PROFILE_DATA.education.college}
            </p>
          </div>

          <nav className="footer-links-group" aria-label="Footer navigation">
            <a href={`mailto:${PROFILE_DATA.contact.email}`} className="footer-link">
              Email
            </a>
            <a
              href={PROFILE_DATA.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <a
              href={PROFILE_DATA.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <Link to="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="footer-link">
              Terms and Conditions
            </Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {PROFILE_DATA.name}. All rights reserved.
          </span>
          <span>{PROFILE_DATA.contact.email}</span>
        </div>
      </div>
    </footer>
  );
}
