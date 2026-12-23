import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import ServiceCard from '../components/ServiceCard.jsx'
import portfolioLiving from '../assets/portfolio-living.jpg'
import heroLivingRoom from '../assets/hero-living-room.jpg'
import stoneImg from '../assets/service-stone-tilings.jpg'
import ceilingImg from '../assets/service-false-ceiling.jpg'
import wardrobesImg from '../assets/service-wardrobes.jpg'
import popImg from '../assets/service-pop-moulding.jpg'

const CommercialSpaces = () => {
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
          src={stoneImg}
          alt="Commercial interior design by Eleanor Interio"
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            objectFit: 'cover',
            objectPosition: 'center center',
            filter: 'brightness(1.05) contrast(1.04)',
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
                Commercial Spaces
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
              <span style={{ color: '#a83735', fontWeight: 500 }}>Commercial Spaces</span>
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
              Elevated offices, retail boutiques, and hospitality spaces that reflect your brand.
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
              src={portfolioLiving}
              alt="Executive commercial lounge interior"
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
              Workspaces &amp; Hospitality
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
              Memorable Environments Built for Business
            </h2>
            <div
              className="mb-3"
              style={{ width: '58px', height: '3px', backgroundColor: '#a83735' }}
            />
            <p className="mb-3" style={{ color: '#474548', fontSize: '0.95rem', lineHeight: 1.65 }}>
              First impressions define your brand. We design high-functioning corporate offices,
              boutique showrooms, cafes, and executive lounges that impress clients while boosting
              team comfort and productivity.
            </p>
            <div className="row g-2 mb-4" style={{ fontSize: '0.9rem', color: '#1e1b18' }}>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Executive Offices &amp; Boardrooms</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Retail Boutiques &amp; Showrooms</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Reception &amp; Client Lounges</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Acoustic Ceilings &amp; Lighting</span>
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
              <span>Discuss Your Project</span>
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

        {/* Sectors We Serve */}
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
            Commercial Spaces We Transform
          </h2>
          <p className="mb-0" style={{ color: '#474548', fontSize: '0.92rem' }}>
            Tailored architectural aesthetics paired with durable commercial finishes
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={heroLivingRoom}
              title="Executive Lounges"
              subtitle="Refined seating & warm hospitality tone"
              titleSize="0.96rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={wardrobesImg}
              title="Custom Millwork"
              subtitle="Built-in display walls & walnut shelving"
              titleSize="0.96rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img="https://cms.interiorcompany.com/wp-content/uploads/2022/04/false-ceiling-meaning-and-concept.jpg"
              title="Architectural Ceilings"
              subtitle="Recessed linear lighting & acoustics"
              titleSize="0.96rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={popImg}
              title="Boutique Interiors"
              subtitle="Distinctive wall detailing for brands"
              titleSize="0.96rem"
            />
          </div>
        </div>

        {/* Highlights Strip */}
        <div
          className="rounded-3 px-4 py-4 mb-5"
          style={{ backgroundColor: '#f6ede6', border: '1px solid #eadfd6' }}
        >
          <div className="row align-items-center text-center gy-3">
            <div className="col-6 col-md-3">
              <p className="mb-1 fw-semibold" style={{ color: '#182643', fontSize: '0.95rem' }}>
                Turnkey Delivery
              </p>
              <p className="mb-0" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Design to final handover
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p className="mb-1 fw-semibold" style={{ color: '#182643', fontSize: '0.95rem' }}>
                Brand Aligned
              </p>
              <p className="mb-0" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Tailored to your identity
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p className="mb-1 fw-semibold" style={{ color: '#182643', fontSize: '0.95rem' }}>
                On-Schedule
              </p>
              <p className="mb-0" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Minimal downtime build
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p className="mb-1 fw-semibold" style={{ color: '#182643', fontSize: '0.95rem' }}>
                Durable Materials
              </p>
              <p className="mb-0" style={{ fontSize: '0.8rem', color: '#474548' }}>
                Built for daily traffic
              </p>
            </div>
          </div>
        </div>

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
                Elevate your commercial space
              </h2>
              <p
                className="mb-0 fst-italic"
                style={{
                  fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.05rem',
                  color: '#e3e6ed',
                }}
              >
                Request a tailored commercial interior proposal and timeline estimate.
              </p>
            </div>
            <div className="col-12 col-lg-4 d-flex justify-content-center justify-content-lg-end">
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
                <span>Request a Proposal</span>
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

export default CommercialSpaces
