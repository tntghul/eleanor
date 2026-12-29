import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import ServiceCard from '../components/ServiceCard.jsx'
import cushionsImg from '../assets/service-cushions.jpg'
import portfolioBedroom from '../assets/portfolio-bedroom.jpg'
import portfolioLiving from '../assets/portfolio-living.jpg'
import heroLivingRoom from '../assets/hero-living-room.jpg'
import wallsImg from '../assets/service-walls-paints.jpg'

const ModularKitchens = () => {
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
          src={cushionsImg}
          alt="Upholstery and soft furnishings by Eleanor Interio"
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
                  fontSize: 'clamp(2.1rem, 4vw, 3.4rem)',
                  lineHeight: 1.08,
                  color: '#182643',
                  letterSpacing: '-0.02em',
                }}
              >
                Upholstery &amp; Soft Furnishings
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
              <span style={{ color: '#a83735', fontWeight: 500 }}>
                Upholstery &amp; Soft Furnishings
              </span>
            </p>
            <p
              className="mb-0 fst-italic mx-auto"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
                color: '#1d2b44',
                maxWidth: '600px',
              }}
            >
              Layered fabrics, bespoke upholstery, curtains, cushions, and rugs that bring warmth and comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-fluid px-3 px-lg-5 py-5">
        {/* Intro Split */}
        <div className="row align-items-center g-4 g-lg-5 mb-5">
          <div className="col-12 col-lg-6 order-lg-2">
            <img
              src={portfolioBedroom}
              alt="Custom upholstered bedroom headboard and layered soft furnishings"
              className="w-100 rounded-3"
              style={{
                aspectRatio: '4 / 3',
                objectFit: 'cover',
                filter: 'brightness(1.08) contrast(1.04) saturate(1.08)',
                boxShadow: '0 10px 26px rgba(24, 38, 67, 0.1)',
              }}
            />
          </div>
          <div className="col-12 col-lg-6 order-lg-1">
            <p
              className="text-uppercase fw-medium mb-2"
              style={{ fontSize: '0.76rem', letterSpacing: '0.16em', color: '#a83735' }}
            >
              Textures, Comfort &amp; Tailoring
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
              The Finishing Touches That Make a Space Feel Complete
            </h2>
            <div
              className="mb-3"
              style={{ width: '58px', height: '3px', backgroundColor: '#a83735' }}
            />
            <p className="mb-3" style={{ color: '#474548', fontSize: '0.95rem', lineHeight: 1.65 }}>
              From custom-upholstered sofas and padded headboards to flowing floor-to-ceiling
              curtains, Roman blinds, cushions, and handwoven rugs, Eleanor Interio curates and
              tailors rich fabrics that add softness, acoustic calm, and timeless character.
            </p>
            <div className="row g-2 mb-4" style={{ fontSize: '0.9rem', color: '#1e1b18' }}>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Sofa &amp; Chair Upholstery</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Custom Curtains &amp; Blinds</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Cushions, Pillows &amp; Throws</span>
              </div>
              <div className="col-12 col-sm-6 d-flex align-items-center gap-2">
                <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                <span>Rugs, Carpets &amp; Bedding</span>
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
              <span>Explore Fabrics With Us</span>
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

        {/* Soft Furnishings Offerings Grid */}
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
            What We Tailor &amp; Curate
          </h2>
          <p className="mb-0" style={{ color: '#474548', fontSize: '0.92rem' }}>
            Rich weaves, harmonious colors, and made-to-measure craftsmanship
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={cushionsImg}
              title="Cushions & Throws"
              subtitle="Layered textures, trims & accent tones"
              titleSize="0.96rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={heroLivingRoom}
              title="Curtains & Roman Blinds"
              subtitle="Sheers, blackout drapes & custom rods"
              titleSize="0.96rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={portfolioLiving}
              title="Custom Upholstery"
              subtitle="Sofas, dining chairs & plush headboards"
              titleSize="0.96rem"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <ServiceCard
              img={wallsImg}
              title="Rugs & Wallcoverings"
              subtitle="Handwoven anchors & soft wall textures"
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
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.6rem, 2.3vw, 2.1rem)',
                  color: '#182643',
                  lineHeight: 1.1,
                }}
              >
                500+
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Curated Fabric Swatches
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.6rem, 2.3vw, 2.1rem)',
                  color: '#182643',
                  lineHeight: 1.1,
                }}
              >
                Bespoke
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Made-to-Measure Stitching
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.6rem, 2.3vw, 2.1rem)',
                  color: '#182643',
                  lineHeight: 1.1,
                }}
              >
                Durable
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Stain-Resistant Options
              </p>
            </div>
            <div className="col-6 col-md-3 position-relative">
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.6rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <p
                className="mb-1 fw-semibold"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.6rem, 2.3vw, 2.1rem)',
                  color: '#182643',
                  lineHeight: 1.1,
                }}
              >
                On-Site
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Installation &amp; Styling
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
                Dress your space with timeless fabrics
              </h2>
              <p
                className="mb-0 fst-italic"
                style={{
                  fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.05rem',
                  color: '#e3e6ed',
                }}
              >
                Book a session to explore curated upholstery, drapery, and rug samples in person.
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
                <span>Book a Fabric Session</span>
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

export default ModularKitchens
