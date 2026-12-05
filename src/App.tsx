import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

function NotFoundPage() {
  return (
    <section className="legal-page" aria-labelledby="not-found-heading">
      <div className="container">
        <header className="legal-header">
          <span className="mono-label mono-label--red">Status // Route Not Found</span>
          <h1 id="not-found-heading" className="legal-title">
            Page Not Found
          </h1>
        </header>
        <div className="legal-content">
          <p style={{ color: 'var(--text-secondary)' }}>
            The requested route does not exist on this portfolio.
          </p>
          <div>
            <Link to="/" className="btn btn-primary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
