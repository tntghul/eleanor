import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Nav.css'
import { residentialSubServices, commercialSubServices } from '../../data/servicesData.js'

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const [suppressHover, setSuppressHover] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isServices = pathname.startsWith('/services')
  const isResidentialActive = pathname.startsWith('/services/residential')
  const isCommercialActive = pathname.startsWith('/services/commercial')
  const isDesigns = pathname === '/designs'
  const isAbout = pathname === '/about'
  const isContact = pathname === '/contact'

  const closeAllMenus = () => {
    setServicesOpen(false)
    setOpenSubmenu(null)
    setMenuOpen(false)
    setSuppressHover(true)
  }

  return (
    <nav
      className="navbar navbar-expand-lg position-relative w-100 px-3 px-lg-5 py-2 py-lg-3"
      style={{
        backgroundColor: '#f6f2ee',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)',
        zIndex: 1050,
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
            <li
              className={`nav-item dropdown position-relative eleanor-dropdown-wrapper ${suppressHover ? 'is-suppressed' : ''}`}
              onMouseEnter={() => {
                setSuppressHover(false)
                setServicesOpen(true)
              }}
              onMouseLeave={() => {
                setSuppressHover(false)
                setServicesOpen(false)
                setOpenSubmenu(null)
              }}
            >
              <button
                type="button"
                className="nav-link bg-transparent text-decoration-none px-0 pb-1 d-inline-flex align-items-center gap-1 border-0 shadow-none"
                aria-expanded={servicesOpen}
                onClick={() => {
                  setSuppressHover(false)
                  setServicesOpen((prev) => {
                    if (prev) setOpenSubmenu(null)
                    return !prev
                  })
                }}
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
                className={`dropdown-menu border-0 eleanor-services-dropdown ${servicesOpen ? 'show' : ''}`}
              >
                {/* 1. Residential Interiors + Flyout Submenu */}
                <li
                  className={`eleanor-has-submenu ${openSubmenu === 'residential' ? 'is-open' : ''}`}
                  onMouseEnter={() => setOpenSubmenu('residential')}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <div className="eleanor-submenu-row">
                    <Link
                      to="/services/residential"
                      className={`dropdown-item ${isResidentialActive ? 'is-active' : ''}`}
                      onClick={closeAllMenus}
                      style={{
                        color: isResidentialActive ? '#a83735' : undefined,
                      }}
                    >
                      Residential Interiors
                    </Link>
                    <button
                      type="button"
                      className="eleanor-submenu-toggle"
                      aria-label="Toggle Residential Interiors submenu"
                      aria-expanded={openSubmenu === 'residential'}
                      onClick={(e) => {
                        e.stopPropagation()
                        setOpenSubmenu((prev) => (prev === 'residential' ? null : 'residential'))
                      }}
                    >
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                        <path
                          d="M6 3.5l4.5 4.5L6 12.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <ul className="eleanor-submenu">
                    {residentialSubServices.map((item) => {
                      const itemPath = `/services/residential/${item.slug}`
                      const isItemActive = pathname === itemPath
                      return (
                        <li key={item.slug}>
                          <Link
                            to={itemPath}
                            className={`dropdown-item ${isItemActive ? 'is-active' : ''}`}
                            onClick={closeAllMenus}
                          >
                            {item.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </li>

                {/* 2. Commercial Spaces + Flyout Submenu */}
                <li
                  className={`eleanor-has-submenu ${openSubmenu === 'commercial' ? 'is-open' : ''}`}
                  onMouseEnter={() => setOpenSubmenu('commercial')}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <div className="eleanor-submenu-row">
                    <Link
                      to="/services/commercial"
                      className={`dropdown-item ${isCommercialActive ? 'is-active' : ''}`}
                      onClick={closeAllMenus}
                      style={{
                        color: isCommercialActive ? '#a83735' : undefined,
                      }}
                    >
                      Commercial Spaces
                    </Link>
                    <button
                      type="button"
                      className="eleanor-submenu-toggle"
                      aria-label="Toggle Commercial Spaces submenu"
                      aria-expanded={openSubmenu === 'commercial'}
                      onClick={(e) => {
                        e.stopPropagation()
                        setOpenSubmenu((prev) => (prev === 'commercial' ? null : 'commercial'))
                      }}
                    >
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                        <path
                          d="M6 3.5l4.5 4.5L6 12.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <ul className="eleanor-submenu">
                    {commercialSubServices.map((item) => {
                      const itemPath = `/services/commercial/${item.slug}`
                      const isItemActive = pathname === itemPath
                      return (
                        <li key={item.slug}>
                          <Link
                            to={itemPath}
                            className={`dropdown-item ${isItemActive ? 'is-active' : ''}`}
                            onClick={closeAllMenus}
                          >
                            {item.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </li>

                {/* 3. Upholstery & Soft furnishings */}
                <li>
                  <Link
                    to="/services/modular-kitchens"
                    className={`dropdown-item ${pathname === '/services/modular-kitchens' ? 'is-active' : ''}`}
                    onClick={closeAllMenus}
                  >
                    Upholstery &amp; Soft furnishings
                  </Link>
                </li>

                {/* 4. 3D Design & Visualization */}
                <li>
                  <Link
                    to="/services/3d-design"
                    className={`dropdown-item ${pathname === '/services/3d-design' ? 'is-active' : ''}`}
                    onClick={closeAllMenus}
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
