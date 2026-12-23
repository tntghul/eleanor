import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isServices = pathname.startsWith('/services')
  const isDesigns = pathname === '/designs'
  const isAbout = pathname === '/about'
  const isContact = pathname === '/contact'

  return (
    <nav
      className="navbar navbar-expand-lg w-100 px-3 px-lg-5 py-2 py-lg-3"
      style={{
        backgroundColor: '#f6f2ee',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)',
      }}
    >
      <div className="container-fluid px-0">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          aria-label="Eleanor Interio Home"
          className="navbar-brand d-inline-flex flex-column align-items-center text-decoration-none me-0 py-0"
          style={{ lineHeight: 1 }}
        >
          <span
            className="position-relative d-inline-flex flex-column align-items-center"
            style={{ paddingTop: '1.1rem' }}
          >
            <svg
              viewBox="0 0 120 34"
              fill="none"
              aria-hidden="true"
              className="position-absolute"
              style={{ top: 0, left: '35%', width: '58%', height: 'auto', overflow: 'visible' }}
            >
              <path
                d="M4 30 L60 4 L116 30"
                stroke="#a83735"
                strokeWidth="4.4"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
            <span
              className="text-nowrap"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                fontWeight: 500,
                fontSize: 'clamp(2.1rem, 3.1vw, 2.75rem)',
                lineHeight: 0.88,
                letterSpacing: '-0.02em',
                color: '#182643',
                transform: 'scaleY(1.06)',
                transformOrigin: 'center bottom',
              }}
            >
              Eleanor
            </span>
          </span>
          <span
            className="text-uppercase text-nowrap mt-1"
            style={{
              fontWeight: 400,
              fontSize: 'clamp(0.65rem, 0.8vw, 0.78rem)',
              letterSpacing: '0.48em',
              textIndent: '0.48em',
              color: '#182643',
            }}
          >
            INTERIO
          </span>
        </Link>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="navbar-toggler border-0 shadow-none"
          aria-controls="eleanorNavbar"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: '#182643' }}
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Center Links & Right CTA Button */}
        <div
          id="eleanorNavbar"
          className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
        >
          {/* Center Navigation Links */}
          <ul className="navbar-nav mx-auto my-3 my-lg-0 align-items-lg-center gap-2 gap-lg-4 gap-xl-5">
            {/* Home */}
            <li className="nav-item">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="nav-link px-0 pb-1 d-inline-block"
                style={{
                  color: isHome ? '#a83735' : '#222831',
                  fontWeight: isHome ? 500 : 400,
                  fontSize: '0.92rem',
                  borderBottom: isHome ? '2px solid #a83735' : '2px solid transparent',
                }}
              >
                Home
              </Link>
            </li>

            {/* Dropdown: Our Services */}
            <li className="nav-item dropdown position-relative">
              <button
                type="button"
                className="nav-link bg-transparent text-decoration-none px-0 pb-1 d-inline-flex align-items-center gap-1 border-0 shadow-none"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen(!servicesOpen)}
                style={{
                  color: isServices ? '#a83735' : '#222831',
                  fontSize: '0.92rem',
                  fontWeight: isServices ? 500 : 400,
                  borderBottom: isServices ? '2px solid #a83735' : '2px solid transparent',
                }}
              >
                <span>Our Services</span>
                <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 6l4.5 4.5L12.5 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <ul
                className={`dropdown-menu border-0 shadow-sm mt-2 ${servicesOpen ? 'show' : ''}`}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '0.5rem',
                  minWidth: '210px',
                  '--bs-dropdown-link-hover-bg': '#f6ede6',
                  '--bs-dropdown-link-hover-color': '#182643',
                  '--bs-dropdown-link-active-bg': '#f6ede6',
                  '--bs-dropdown-link-active-color': '#a83735',
                }}
              >
                <li>
                  <Link
                    to="/services/residential"
                    className="dropdown-item py-2"
                    onClick={() => {
                      setServicesOpen(false)
                      setMenuOpen(false)
                    }}
                    style={{
                      color: pathname === '/services/residential' ? '#a83735' : '#182643',
                      fontSize: '0.88rem',
                    }}
                  >
                    Residential Interiors
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/modular-kitchens"
                    className="dropdown-item py-2"
                    onClick={() => {
                      setServicesOpen(false)
                      setMenuOpen(false)
                    }}
                    style={{
                      color: pathname === '/services/modular-kitchens' ? '#a83735' : '#182643',
                      fontSize: '0.88rem',
                    }}
                  >
                    Modular Kitchens
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/commercial"
                    className="dropdown-item py-2"
                    onClick={() => {
                      setServicesOpen(false)
                      setMenuOpen(false)
                    }}
                    style={{
                      color: pathname === '/services/commercial' ? '#a83735' : '#182643',
                      fontSize: '0.88rem',
                    }}
                  >
                    Commercial Spaces
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/3d-design"
                    className="dropdown-item py-2"
                    onClick={() => {
                      setServicesOpen(false)
                      setMenuOpen(false)
                    }}
                    style={{
                      color: pathname === '/services/3d-design' ? '#a83735' : '#182643',
                      fontSize: '0.88rem',
                    }}
                  >
                    3D Design &amp; Visualization
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link
                to="/designs"
                onClick={() => setMenuOpen(false)}
                className="nav-link px-0 pb-1 d-inline-block"
                style={{
                  color: isDesigns ? '#a83735' : '#222831',
                  fontWeight: isDesigns ? 500 : 400,
                  fontSize: '0.92rem',
                  borderBottom: isDesigns ? '2px solid #a83735' : '2px solid transparent',
                }}
              >
                Our Designs
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="nav-link px-0 pb-1 d-inline-block"
                style={{
                  color: isAbout ? '#a83735' : '#222831',
                  fontWeight: isAbout ? 500 : 400,
                  fontSize: '0.92rem',
                  borderBottom: isAbout ? '2px solid #a83735' : '2px solid transparent',
                }}
              >
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="nav-link px-0 pb-1 d-inline-block"
                style={{
                  color: isContact ? '#a83735' : '#222831',
                  fontWeight: isContact ? 500 : 400,
                  fontSize: '0.92rem',
                  borderBottom: isContact ? '2px solid #a83735' : '2px solid transparent',
                }}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Right: CTA Pill Button */}
          <div className="d-flex justify-content-start justify-content-lg-end pb-2 pb-lg-0">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn rounded-pill border-0 text-white fw-medium text-nowrap px-4"
              style={{
                background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                fontSize: '0.88rem',
                letterSpacing: '0.015em',
                paddingTop: '0.72rem',
                paddingBottom: '0.72rem',
                boxShadow: '0 4px 12px rgba(168, 55, 53, 0.25)',
              }}
            >
              Get a Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav
