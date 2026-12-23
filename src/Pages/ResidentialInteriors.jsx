import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import ServiceCard from '../components/ServiceCard.jsx'
import heroLivingRoom from '../assets/hero-living-room.jpg'
import portfolioBedroom from '../assets/portfolio-bedroom.jpg'
import portfolioLiving from '../assets/portfolio-living.jpg'
import wardrobesImg from '../assets/service-wardrobes.jpg'
import popImg from '../assets/service-pop-moulding.jpg'
import ceilingImg from '../assets/service-false-ceiling.jpg'
import cushionsImg from '../assets/service-cushions.jpg'
import wallsImg from '../assets/service-walls-paints.jpg'

const ResidentialInteriors = () => {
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
        style={{ minHeight: 'clamp(260px, 38vh, 360px)' }}
      >
        <img
          src={heroLivingRoom}
          alt="Residential interior living room by Eleanor Interio"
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
              'linear-gradient(90deg, rgba(247, 245, 242, 0.96) 0%, rgba(247, 245, 242, 0.88) 45%, rgba(247, 245, 242, 0.65) 100%)',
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
                className="mb-0"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)',
                  lineHeight: 1.08,
                  color: '#182643',
                  letterSpacing: '-0.02em',
                }}
              >
                Residential Interiors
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
              <span style={{ color: '#182643' }}>Our Services</span>
              <span className="mx-2" style={{ color: '#a83735' }}>
                &bull;
              </span>
              <span style={{ color: '#a83735', fontWeight: 500 }}>Residential Interiors</span>
            </p>
            <p
              className="mb-0 fst-italic mx-auto"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
                color: '#1d2b44',
                maxWidth: '580px',
              }}
            >
              Warm, timeless, and deeply personal homes tailored to your everyday living.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-fluid px-3 px-lg-5 py-5">
        {/* Intro Split */}
        <div className="row align-items-center g-4 g-lg-5 mb-5">
          <div className="col-12 col-lg-6">
            <img
              src={portfolioBedroom}
              alt="Luxury paneled master bedroom"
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
              Complete Home Solutions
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
              Spaces That Feel Effortlessly Like Home
            </h2>
            <div
              className="mb-3"
              style={{ width: '58px', height: '3px', backgroundColor: '#a83735' }}
            />
            <p className="mb-3" style={{ color: '#474548', fontSize: '0.95rem', lineHeight: 1.65 }}>
              From cozy apartments to spacious villas, Eleanor Interio transforms every corner of
              your residence into a cohesive sanctuary. We balance architectural details, soft
              lighting, custom furniture, and curated textures for beauty that lasts.
            </p>
            <div className="row g-2 mb-4" style={{ fontSize: '0.9rem', color: '#1e1b18' }}>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Living &amp; Dining Room Styling</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Master &amp; Guest Bedroom Suites</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>POP, Moulding &amp; False Ceilings</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Custom Furniture &amp; Soft Decor</span>
              </div>
            </div>
            <Link
              to="/contact"
              className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
              style={{
                background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                fontSize: '0.9rem',
                paddingTop: '0.78rem',
                paddingBottom: '0.78rem',
                boxShadow: '0 6px 16px rgba(168, 55, 53, 0.25)',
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

        {/* What We Cover Grid */}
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
            What We Design For Your Home
          </h2>
          <p className="mb-0" style={{ color: '#474548', fontSize: '0.92rem' }}>
            Every room thoughtfully curated from concept to final styling
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-12 col-sm-6 col-lg-4">
            <ServiceCard
              img={portfolioLiving}
              title="Living & Lounge Rooms"
              subtitle="Statement sofas, warm lighting & art walls"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <ServiceCard
              img={wardrobesImg}
              title="Bedrooms & Wardrobes"
              subtitle="Restful palettes & floor-to-ceiling storage"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <ServiceCard
              img={popImg}
              title="POP & Wall Moulding"
              subtitle="Classic paneling for timeless depth"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <ServiceCard
              img="https://cms.interiorcompany.com/wp-content/uploads/2022/04/false-ceiling-meaning-and-concept.jpg"
              title="False Ceiling & Lighting"
              subtitle="Layered cove LEDs & sculptural fixtures"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <ServiceCard
              img={wallsImg}
              title="Walls, Paints & Textures"
              subtitle="Refined finishes curated for natural light"
              titleSize="0.98rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <ServiceCard
              img={cushionsImg}
              title="Soft Furnishings & Stone"
              subtitle="Plush cushions, rugs & veined marble"
              titleSize="0.98rem"
            />
          </div>
        </div>

        {/* Highlight Bar: 4-Step Process */}
        {/* <div
          className="rounded-3 px-4 py-4 mb-5"
          style={{ backgroundColor: '#f6ede6', border: '1px solid #eadfd6' }}
        >
          <div className="row align-items-center text-center gy-3">
            <div className="col-6 col-md-3 position-relative">
              <p className="mb-1 fw-semibold" style={{ color: '#a83735', fontSize: '0.82rem', letterSpacing: '0.1em' }}>
                STEP 01
              </p>
              <p className="mb-0 fw-medium" style={{ color: '#182643', fontSize: '0.92rem' }}>
                Consultation &amp; Brief
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p className="mb-1 fw-semibold" style={{ color: '#a83735', fontSize: '0.82rem', letterSpacing: '0.1em' }}>
                STEP 02
              </p>
              <p className="mb-0 fw-medium" style={{ color: '#182643', fontSize: '0.92rem' }}>
                Concept &amp; 3D Design
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p className="mb-1 fw-semibold" style={{ color: '#a83735', fontSize: '0.82rem', letterSpacing: '0.1em' }}>
                STEP 03
              </p>
              <p className="mb-0 fw-medium" style={{ color: '#182643', fontSize: '0.92rem' }}>
                Craftsmanship &amp; Build
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p className="mb-1 fw-semibold" style={{ color: '#a83735', fontSize: '0.82rem', letterSpacing: '0.1em' }}>
                STEP 04
              </p>
              <p className="mb-0 fw-medium" style={{ color: '#182643', fontSize: '0.92rem' }}>
                Styling &amp; Handover
              </p>
            </div>
          </div>
        </div> */}

        {/* Bottom CTA */}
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
                  fontSize: 'clamp(1.9rem, 2.8vw, 2.4rem)',
                }}
              >
                Ready to transform your home?
              </h2>
              <p
                className="mb-0 fst-italic"
                style={{
                  fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.05rem',
                  color: '#e3e6ed',
                }}
              >
                Schedule a complimentary site visit and design discussion with our team.
              </p>
            </div>
            <div className="col-12 col-lg-4 d-flex justify-content-center justify-content-lg-end gap-3 flex-wrap">
              <Link
                to="/designs"
                className="btn rounded-pill text-white fw-medium px-4"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.45)',
                  fontSize: '0.9rem',
                  paddingTop: '0.76rem',
                  paddingBottom: '0.76rem',
                }}
              >
                View Designs
              </Link>
              <Link
                to="/contact"
                className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
                style={{
                  background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                  fontSize: '0.9rem',
                  paddingTop: '0.78rem',
                  paddingBottom: '0.78rem',
                }}
              >
                <span>Get Started</span>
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

export default ResidentialInteriors
