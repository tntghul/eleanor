import 'bootstrap/dist/css/bootstrap.min.css'
import heroLivingRoom from '../assets/hero-living-room.jpg'

const HeroSection = () => {
  return (
    <section
      id="home"
      className="position-relative w-100 d-flex align-items-center overflow-hidden"
      style={{
        minHeight: 'clamp(460px, 72vh, 660px)',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Clean Background Image */}
      <img
        src={heroLivingRoom}
        alt="Luxury living room interior designed by Eleanor Interio"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          objectFit: 'cover',
          objectPosition: 'center center',
          filter: 'brightness(1.08) contrast(1.05) saturate(1.08)',
          zIndex: 0,
        }}
      />

      {/* Soft Gradient Overlay for Text Readability */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(247, 245, 242, 0.96) 0%, rgba(247, 245, 242, 0.88) 28%, rgba(247, 245, 242, 0.5) 48%, rgba(247, 245, 242, 0) 68%)',
          zIndex: 1,
        }}
      />

      {/* Hero Text Overlay */}
      {/* <div
        className="container-fluid position-relative px-4 px-lg-5 py-5"
        style={{ zIndex: 2 }}
      >
        <div className="row">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            <h1
              className="mb-2"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: 'clamp(2.75rem, 5vw, 4.4rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#182643',
              }}
            >
              Eleanor Interio
            </h1>

            <p
              className="mb-3"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontWeight: 400,
                fontSize: 'clamp(1.25rem, 2.2vw, 1.85rem)',
                lineHeight: 1.3,
                color: '#182643',
              }}
            >
              Design
              <span className="mx-2 mx-sm-3" style={{ color: '#a83735' }}>
                &bull;
              </span>
              Decor
              <span className="mx-2 mx-sm-3" style={{ color: '#a83735' }}>
                &bull;
              </span>
              Inspire
            </p>

            <p
              className="fst-italic mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.2vw, 1.08rem)',
                lineHeight: 1.55,
                color: '#1d2b44',
                maxWidth: '410px',
              }}
            >
              Transforming spaces into
              <br />
              beautiful, functional and inspiring homes.
            </p>

            <a
              href="services/residential"
              className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
              style={{
                background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                fontSize: '0.9rem',
                letterSpacing: '0.015em',
                paddingTop: '0.78rem',
                paddingBottom: '0.78rem',
                boxShadow: '0 6px 16px rgba(168, 55, 53, 0.25)',
              }}
            >
              <span>Explore Our Services</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                <path
                  d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div> */}
    </section>
  )
}

export default HeroSection
