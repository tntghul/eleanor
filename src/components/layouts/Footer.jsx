import 'bootstrap/dist/css/bootstrap.min.css'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer
      className="w-100"
      style={{
        backgroundColor: '#182643',
        color: '#ffffff',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Row: Logo | Tagline | CTA Button */}
      <div className="container-fluid px-3 px-lg-5 pt-4 pb-2">
        <div className="row align-items-center g-3">
          {/* Left: Brand Logo */}
          <div className="col-12 col-lg-auto d-flex align-items-center justify-content-center justify-content-lg-start gap-lg-5">
            <Link
              to="/"
              aria-label="Eleanor Interio Home"
              className="position-relative d-inline-flex flex-column align-items-center text-decoration-none text-white"
              style={{ lineHeight: 1, paddingTop: '1.35rem' }}
            >
              <svg
                viewBox="0 0 120 34"
                fill="none"
                aria-hidden="true"
                className="position-absolute"
                style={{ top: 0, left: '36%', width: '56%', height: 'auto', overflow: 'visible' }}
              >
                <path
                  d="M4 30 L60 4 L116 30"
                  stroke="#a83735"
                  strokeWidth="4.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
              <span
                className="text-nowrap text-white"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 500,
                  fontSize: 'clamp(2.55rem, 3.8vw, 3.35rem)',
                  lineHeight: 0.88,
                  letterSpacing: '-0.02em',
                  transform: 'scaleY(1.06)',
                  transformOrigin: 'center bottom',
                }}
              >
                Eleanor
              </span>
            </Link>

            {/* Vertical Divider (Desktop) */}
            <span
              className="d-none d-lg-block"
              aria-hidden="true"
              style={{ width: '1px', height: '2.35rem', backgroundColor: 'rgba(255, 255, 255, 0.38)' }}
            />
          </div>

          {/* Center: Tagline */}
          <div className="col-12 col-lg text-center">
            <p
              className="mb-0 fst-italic text-white"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontWeight: 400,
                fontSize: 'clamp(1.35rem, 2.3vw, 2.1rem)',
                lineHeight: 1.2,
              }}
            >
              Let&rsquo;s design your dream space together.
            </p>
          </div>

          {/* Right: CTA Button */}
          <div className="col-12 col-lg-auto d-flex justify-content-center justify-content-lg-end">
            <Link
              to="/contact"
              className="btn rounded-pill d-inline-flex align-items-center justify-content-center gap-2 border-0 text-white fw-medium text-nowrap px-4"
              style={{
                background: 'linear-gradient(180deg, #b9423f 0%, #a83735 100%)',
                fontSize: 'clamp(0.82rem, 0.95vw, 0.92rem)',
                letterSpacing: '0.015em',
                paddingTop: '0.78rem',
                paddingBottom: '0.78rem',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
              }}
            >
              <span>Book a Consultation</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                <path
                  d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Middle Row: Divider Line with INTERIO */}
      <div className="d-flex align-items-center w-100 my-1">
        <div
          className="flex-grow-1 flex-lg-grow-0"
          aria-hidden="true"
          style={{ width: '3rem', height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.38)' }}
        />
        <span
          className="px-2 px-lg-3 text-uppercase text-nowrap text-white"
          style={{
            fontWeight: 300,
            fontSize: 'clamp(0.75rem, 0.95vw, 0.9rem)',
            letterSpacing: '0.52em',
            textIndent: '0.52em',
            lineHeight: 1.2,
          }}
        >
          INTERIO
        </span>
        <div
          className="flex-grow-1"
          aria-hidden="true"
          style={{ height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.38)' }}
        />
      </div>

      {/* Bottom Row: Navigation Links | Social Icons */}
      <div className="container-fluid px-3 px-lg-5 pt-2 pb-4">
        <div className="row align-items-center gy-3">
          <div className="d-none d-lg-block col-lg-2" />

          {/* Center: Navigation Links */}
          <nav
            className="col-12 col-lg-8 d-flex flex-wrap justify-content-center align-items-center row-gap-2"
            aria-label="Footer navigation"
          >
            <Link
              to="/"
              className="text-decoration-none text-nowrap px-1"
              style={{ color: '#e3e6ed', fontSize: '0.86rem', letterSpacing: '0.02em' }}
            >
              Home
            </Link>
            <span className="mx-2 mx-md-3" aria-hidden="true" style={{ color: 'rgba(255, 255, 255, 0.38)', fontSize: '0.85rem' }}>
              |
            </span>
            <Link
              to="/services/residential"
              className="text-decoration-none text-nowrap px-1"
              style={{ color: '#e3e6ed', fontSize: '0.86rem', letterSpacing: '0.02em' }}
            >
              Our Services
            </Link>
            <span className="mx-2 mx-md-3" aria-hidden="true" style={{ color: 'rgba(255, 255, 255, 0.38)', fontSize: '0.85rem' }}>
              |
            </span>
            <Link
              to="/designs"
              className="text-decoration-none text-nowrap px-1"
              style={{ color: '#e3e6ed', fontSize: '0.86rem', letterSpacing: '0.02em' }}
            >
              Our Designs
            </Link>
            <span className="mx-2 mx-md-3" aria-hidden="true" style={{ color: 'rgba(255, 255, 255, 0.38)', fontSize: '0.85rem' }}>
              |
            </span>
            <Link
              to="/about"
              className="text-decoration-none text-nowrap px-1"
              style={{ color: '#e3e6ed', fontSize: '0.86rem', letterSpacing: '0.02em' }}
            >
              About Us
            </Link>
            <span className="mx-2 mx-md-3" aria-hidden="true" style={{ color: 'rgba(255, 255, 255, 0.38)', fontSize: '0.85rem' }}>
              |
            </span>
            <Link
              to="/contact"
              className="text-decoration-none text-nowrap px-1"
              style={{ color: '#e3e6ed', fontSize: '0.86rem', letterSpacing: '0.02em' }}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right: Social Icons */}
          <div
            className="col-12 col-lg-2 d-flex justify-content-center justify-content-lg-end align-items-center gap-3"
            aria-label="Social media links"
          >
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center justify-content-center text-decoration-none text-white"
              style={{ width: '24px', height: '24px' }}
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center justify-content-center text-decoration-none text-white"
              style={{ width: '24px', height: '24px' }}
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>

            {/* Pinterest */}
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center justify-content-center text-decoration-none text-white"
              style={{ width: '24px', height: '24px' }}
              aria-label="Pinterest"
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center justify-content-center text-decoration-none text-white"
              style={{ width: '24px', height: '24px' }}
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
                <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.339 18.337H5.667v-8.59h2.672v8.59zM7.003 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.763h-2.669V14.16c0-.996-.018-2.277-1.388-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248h-2.667v-8.59h2.56v1.174h.037c.355-.675 1.227-1.387 2.524-1.387 2.704 0 3.203 1.778 3.203 4.092v4.71z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
