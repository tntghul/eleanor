import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import ServiceCard from '../components/ServiceCard.jsx'
import heroLivingRoom from '../assets/hero-living-room.jpg'
import portfolioBedroom from '../assets/portfolio-bedroom.jpg'
import popImg from '../assets/service-pop-moulding.jpg'
import wallsImg from '../assets/service-walls-paints.jpg'
import cushionsImg from '../assets/service-cushions.jpg'

const AboutUs = () => {
  return (
    <div
      style={{
        backgroundColor: '#fffaf7',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Hero Banner */}
      <section
        className="position-relative w-100 d-flex align-items-center overflow-hidden"
        style={{ minHeight: 'clamp(240px, 34vh, 330px)' }}
      >
        <img
          src={portfolioBedroom}
          alt="About Eleanor Interio studio"
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            objectFit: 'cover',
            objectPosition: 'center center',
            filter: 'brightness(1.06) contrast(1.04)',
            zIndex: 0,
          }}
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(90deg, rgba(247, 245, 242, 0.96) 0%, rgba(247, 245, 242, 0.88) 45%, rgba(247, 245, 242, 0.72) 100%)',
            zIndex: 1,
          }}
        />
        <div className="container-fluid position-relative px-4 px-lg-5 py-5" style={{ zIndex: 2 }}>
          <div className="text-center">
            <div className="d-flex align-items-center justify-content-center gap-3 gap-md-4 mb-2">
              <span
                className="d-none d-sm-block flex-grow-1"
                aria-hidden="true"
                style={{
                  maxWidth: '180px',
                  height: '1px',
                  backgroundColor: 'rgba(24, 38, 67, 0.28)',
                }}
              />
              <h1
                className="mb-0 text-nowrap"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.6rem)',
                  lineHeight: 1.05,
                  color: '#182643',
                  letterSpacing: '-0.02em',
                }}
              >
                About Us
              </h1>
              <span
                className="d-none d-sm-block flex-grow-1"
                aria-hidden="true"
                style={{
                  maxWidth: '180px',
                  height: '1px',
                  backgroundColor: 'rgba(24, 38, 67, 0.28)',
                }}
              />
            </div>

            <p className="mb-2" style={{ fontSize: '0.88rem', color: '#1d2b44' }}>
              <Link to="/" className="text-decoration-none" style={{ color: '#182643' }}>
                Home
              </Link>
              <span className="mx-2" style={{ color: '#a83735' }}>
                &bull;
              </span>
              <span style={{ color: '#a83735', fontWeight: 500 }}>About Us</span>
            </p>

            <p
              className="mb-0 fst-italic mx-auto"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
                color: '#1d2b44',
                maxWidth: '560px',
              }}
            >
              Crafting warm, functional, and timeless spaces that feel unmistakably yours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-fluid px-3 px-lg-5 py-5">
        {/* Our Story Split Section */}
        <div className="row align-items-center g-4 g-lg-5 mb-5">
          <div className="col-12 col-lg-6">
            <img
              src={heroLivingRoom}
              alt="Eleanor Interio living room design"
              className="w-100 rounded-3"
              style={{
                aspectRatio: '4 / 3',
                objectFit: 'cover',
                filter: 'brightness(1.08) contrast(1.04) saturate(1.08)',
                boxShadow: '0 10px 26px rgba(24, 38, 67, 0.1)',
              }}
            />
          </div>

          <div className="col-12 col-lg-6">
            <p
              className="text-uppercase fw-medium mb-2"
              style={{ fontSize: '0.76rem', letterSpacing: '0.16em', color: '#a83735' }}
            >
              Our Story
            </p>
            <h2
              className="mb-2"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: 'clamp(1.9rem, 2.8vw, 2.6rem)',
                color: '#182643',
                lineHeight: 1.15,
              }}
            >
              Design Rooted in Warmth &amp; Craftsmanship
            </h2>
            <div
              className="mb-3"
              style={{ width: '58px', height: '3px', backgroundColor: '#a83735' }}
            />
            <p className="mb-3" style={{ color: '#474548', fontSize: '0.95rem', lineHeight: 1.65 }}>
              Eleanor Interio was founded with a simple belief: great interiors should look refined,
              feel inviting, and work effortlessly for the people who live in them. Over the years,
              we have helped homeowners and businesses transform blank walls into harmonious,
              enduring spaces filled with character.
            </p>
            <p className="mb-4" style={{ color: '#474548', fontSize: '0.95rem', lineHeight: 1.65 }}>
              From initial floor-plan concepts and 3D visualization to fine carpentry, lighting,
              paint finishes, and final decor styling, our team manages every detail under one roof
              with honest communication and on-time delivery.
            </p>

            <div className="row g-2 mb-4" style={{ fontSize: '0.9rem', color: '#1e1b18' }}>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>End-to-End Turnkey Execution</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Curated Premium Materials</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Dedicated Design Supervision</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Transparent Timelines &amp; Costing</span>
              </div>
            </div>

            <Link
              to="/designs"
              className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
              style={{
                background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                fontSize: '0.9rem',
                paddingTop: '0.78rem',
                paddingBottom: '0.78rem',
                boxShadow: '0 6px 16px rgba(168, 55, 53, 0.25)',
              }}
            >
              <span>Explore Our Designs</span>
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

        {/* Milestones Strip (matches Home Why Choose bar) */}
        <div
          className="rounded-3 px-4 py-4 mb-5"
          style={{ backgroundColor: '#f6ede6', border: '1px solid #eadfd6' }}
        >
          <div className="row align-items-center text-center gy-3">
            <div className="col-6 col-md-3">
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.9rem, 2.8vw, 2.5rem)',
                  lineHeight: 1,
                  color: '#182643',
                }}
              >
                120+
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Spaces Transformed
              </p>
            </div>

            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.8rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.9rem, 2.8vw, 2.5rem)',
                  lineHeight: 1,
                  color: '#182643',
                }}
              >
                8+
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Years of Craftsmanship
              </p>
            </div>

            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.8rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.9rem, 2.8vw, 2.5rem)',
                  lineHeight: 1,
                  color: '#182643',
                }}
              >
                15+
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Design Specialists
              </p>
            </div>

            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.8rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.9rem, 2.8vw, 2.5rem)',
                  lineHeight: 1,
                  color: '#182643',
                }}
              >
                98%
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="row g-4 mb-5">
          <div className="col-12 col-lg-6">
            <div
              className="h-100 rounded-3 p-4 p-lg-5"
              style={{
                backgroundColor: '#faf5f1',
                border: '1px solid #f0e8e2',
                boxShadow: '0 6px 20px rgba(24, 38, 67, 0.05)',
              }}
            >
              <p
                className="text-uppercase fw-medium mb-2"
                style={{ fontSize: '0.74rem', letterSpacing: '0.16em', color: '#a83735' }}
              >
                Our Mission
              </p>
              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)',
                  color: '#182643',
                }}
              >
                Spaces Designed Around Real Living
              </h3>
              <div
                className="mb-3"
                style={{ width: '48px', height: '2.5px', backgroundColor: '#a83735' }}
              />
              <p className="mb-0" style={{ color: '#474548', fontSize: '0.94rem', lineHeight: 1.65 }}>
                To design thoughtful, enduring interiors that balance beauty, comfort, and
                practicality — guiding every client smoothly from the very first sketch to the day
                they step into their finished space.
              </p>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div
              className="h-100 rounded-3 p-4 p-lg-5 text-white"
              style={{
                backgroundColor: '#182643',
                boxShadow: '0 10px 26px rgba(24, 38, 67, 0.14)',
              }}
            >
              <p
                className="text-uppercase fw-medium mb-2"
                style={{ fontSize: '0.74rem', letterSpacing: '0.16em', color: '#d87b79' }}
              >
                Our Vision
              </p>
              <h3
                className="mb-2 text-white"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)',
                }}
              >
                Timeless Design, Trusted Craft
              </h3>
              <div
                className="mb-3"
                style={{ width: '48px', height: '2.5px', backgroundColor: '#a83735' }}
              />
              <p className="mb-0" style={{ color: '#e3e6ed', fontSize: '0.94rem', lineHeight: 1.65 }}>
                To become a beloved interior design studio recognized for refined aesthetics,
                dependable execution, and deeply personal homes that stay inspiring for decades.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Row */}
        <div className="text-center mb-4">
          <h2
            className="mb-1"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
              fontWeight: 600,
              fontSize: 'clamp(1.85rem, 2.8vw, 2.4rem)',
              color: '#182643',
            }}
          >
            What Guides Our Work
          </h2>
          <p className="mb-0" style={{ color: '#474548', fontSize: '0.92rem' }}>
            Four simple principles behind every project we deliver
          </p>
        </div>

        <div className="row g-3 g-lg-4 mb-5">
          <div className="col-6 col-lg-3">
            <div
              className="h-100 rounded-3 p-4 text-center"
              style={{
                backgroundColor: '#faf5f1',
                border: '1px solid #f0e8e2',
                boxShadow: '0 4px 14px rgba(24, 38, 67, 0.05)',
              }}
            >
              <svg viewBox="0 0 36 36" width="34" height="34" fill="none" className="mb-3" aria-hidden="true">
                <path
                  d="M9 6h18l6 8-15 16L3 14l6-8z"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 14h30M13 6l-3 8 8 16 8-16-3-8"
                  stroke="#182643"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              <h3 className="mb-1 fw-semibold" style={{ fontSize: '0.95rem', color: '#1e1b18' }}>
                Timeless Aesthetics
              </h3>
              <p className="mb-0 fst-italic" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Designs that age gracefully beyond short-lived trends.
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div
              className="h-100 rounded-3 p-4 text-center"
              style={{
                backgroundColor: '#faf5f1',
                border: '1px solid #f0e8e2',
                boxShadow: '0 4px 14px rgba(24, 38, 67, 0.05)',
              }}
            >
              <svg viewBox="0 0 36 36" width="34" height="34" fill="none" className="mb-3" aria-hidden="true">
                <circle cx="18" cy="18" r="5" stroke="#182643" strokeWidth="1.7" />
                <path
                  d="M18 4l2.2 3.1 3.8-.5.9 3.7 3.5 1.5-.8 3.7 2.5 2.8-2.5 2.8.8 3.7-3.5 1.5-.9 3.7-3.8-.5L18 32l-2.2-3.1-3.8.5-.9-3.7-3.5-1.5.8-3.7L5.9 18l2.5-2.8-.8-3.7 3.5-1.5.9-3.7 3.8.5L18 4z"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
              <h3 className="mb-1 fw-semibold" style={{ fontSize: '0.95rem', color: '#1e1b18' }}>
                Quality First
              </h3>
              <p className="mb-0 fst-italic" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Durable finishes, trusted hardware &amp; fine joinery.
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div
              className="h-100 rounded-3 p-4 text-center"
              style={{
                backgroundColor: '#faf5f1',
                border: '1px solid #f0e8e2',
                boxShadow: '0 4px 14px rgba(24, 38, 67, 0.05)',
              }}
            >
              <svg viewBox="0 0 36 36" width="34" height="34" fill="none" className="mb-3" aria-hidden="true">
                <circle cx="18" cy="18" r="13" stroke="#182643" strokeWidth="1.7" />
                <circle cx="13.5" cy="14.5" r="1.4" fill="#182643" />
                <circle cx="22.5" cy="14.5" r="1.4" fill="#182643" />
                <path
                  d="M12.5 21.5c1.5 2.4 3.4 3.5 5.5 3.5s4-1.1 5.5-3.5"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <h3 className="mb-1 fw-semibold" style={{ fontSize: '0.95rem', color: '#1e1b18' }}>
                Client-First Care
              </h3>
              <p className="mb-0 fst-italic" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Every choice begins with listening to your lifestyle.
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div
              className="h-100 rounded-3 p-4 text-center"
              style={{
                backgroundColor: '#faf5f1',
                border: '1px solid #f0e8e2',
                boxShadow: '0 4px 14px rgba(24, 38, 67, 0.05)',
              }}
            >
              <svg viewBox="0 0 36 36" width="34" height="34" fill="none" className="mb-3" aria-hidden="true">
                <circle cx="18" cy="18" r="12" stroke="#182643" strokeWidth="1.7" />
                <path
                  d="M18 11v7l4.5 3"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h3 className="mb-1 fw-semibold" style={{ fontSize: '0.95rem', color: '#1e1b18' }}>
                On-Time Handover
              </h3>
              <p className="mb-0 fst-italic" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Clear schedules and smooth, reliable delivery.
              </p>
            </div>
          </div>
        </div>

        {/* Design Philosophy Grid (reusing ServiceCard) */}
        <div className="text-center mb-4">
          <h2
            className="mb-1"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
              fontWeight: 600,
              fontSize: 'clamp(1.85rem, 2.8vw, 2.4rem)',
              color: '#182643',
            }}
          >
            Our Design Philosophy
          </h2>
          <p className="mb-0" style={{ color: '#474548', fontSize: '0.92rem' }}>
            Harmonizing proportion, palette, and texture in every room
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-12 col-md-4">
            <ServiceCard
              img={popImg}
              title="Architectural Detail"
              subtitle="Classic proportions, moulding & balanced symmetry"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-md-4">
            <ServiceCard
              img={wallsImg}
              title="Thoughtful Color Palette"
              subtitle="Warm neutrals anchored by navy & terracotta"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-md-4">
            <ServiceCard
              img={cushionsImg}
              title="Tactile Materiality"
              subtitle="Layered fabrics, wood warmth & brushed brass"
              titleSize="0.98rem"
            />
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div
          className="rounded-3 px-4 py-5 px-lg-5 text-center text-lg-start"
          style={{
            backgroundColor: '#182643',
            boxShadow: '0 12px 30px rgba(24, 38, 67, 0.14)',
          }}
        >
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-8">
              <h2
                className="mb-2 text-white"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(1.9rem, 2.8vw, 2.5rem)',
                }}
              >
                Let&rsquo;s build your dream space together
              </h2>
              <p
                className="mb-0 fst-italic"
                style={{
                  fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.05rem',
                  color: '#e3e6ed',
                }}
              >
                Connect with our studio for a personalized design consultation.
              </p>
            </div>
            <div className="col-12 col-lg-4 d-flex justify-content-center justify-content-lg-end">
              <Link
                to="/contact"
                className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
                style={{
                  background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                  fontSize: '0.92rem',
                  paddingTop: '0.8rem',
                  paddingBottom: '0.8rem',
                }}
              >
                <span>Book a Free Consultation</span>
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
      </section>
    </div>
  )
}

export default AboutUs
