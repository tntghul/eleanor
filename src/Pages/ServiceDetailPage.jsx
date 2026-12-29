import { Link, useParams } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import ServiceCard from '../components/ServiceCard.jsx'
import { serviceCategories } from '../data/servicesData.js'

const ServiceDetailPage = () => {
  const { category, slug } = useParams()
  const categoryData = serviceCategories[category]
  const service = categoryData?.items.find((item) => item.slug === slug)

  if (!categoryData || !service) {
    return (
      <section
        className="w-100 py-5 text-center"
        style={{
          backgroundColor: '#fffaf7',
          minHeight: '55vh',
          fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
        }}
      >
        <div className="container py-5">
          <h1
            className="mb-3"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
              fontWeight: 600,
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              color: '#182643',
            }}
          >
            Service Not Found
          </h1>
          <p className="mb-4" style={{ color: '#474548', fontSize: '0.95rem' }}>
            The service page you are looking for is unavailable. Explore our services below.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link
              to="/services/residential"
              className="btn rounded-pill border-0 text-white fw-medium px-4 py-2"
              style={{ backgroundColor: '#182643', fontSize: '0.9rem' }}
            >
              Residential Interiors
            </Link>
            <Link
              to="/services/commercial"
              className="btn rounded-pill border-0 text-white fw-medium px-4 py-2"
              style={{
                background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                fontSize: '0.9rem',
              }}
            >
              Commercial Spaces
            </Link>
          </div>
        </div>
      </section>
    )
  }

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
          src={service.heroImage}
          alt={`${service.title} by Eleanor Interio`}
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
              'linear-gradient(90deg, rgba(247, 245, 242, 0.96) 0%, rgba(247, 245, 242, 0.89) 45%, rgba(247, 245, 242, 0.68) 100%)',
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
                  maxWidth: '150px',
                  height: '1px',
                  backgroundColor: 'rgba(24, 38, 67, 0.28)',
                }}
              />
              <h1
                className="mb-0"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
                  lineHeight: 1.1,
                  color: '#182643',
                  letterSpacing: '-0.02em',
                }}
              >
                {service.title}
              </h1>
              <span
                className="d-none d-sm-block flex-grow-1"
                aria-hidden="true"
                style={{
                  maxWidth: '150px',
                  height: '1px',
                  backgroundColor: 'rgba(24, 38, 67, 0.28)',
                }}
              />
            </div>

            <p className="mb-2" style={{ fontSize: '0.86rem', color: '#1d2b44' }}>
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
              <Link to={categoryData.path} className="text-decoration-none" style={{ color: '#182643' }}>
                {categoryData.label}
              </Link>
              <span className="mx-2" style={{ color: '#a83735' }}>
                &bull;
              </span>
              <span style={{ color: '#a83735', fontWeight: 500 }}>{service.label}</span>
            </p>

            <p
              className="mb-0 fst-italic mx-auto"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1rem, 1.35vw, 1.18rem)',
                color: '#1d2b44',
                maxWidth: '620px',
              }}
            >
              {service.tagline}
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
              src={service.introImage}
              alt={service.title}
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
              {service.eyebrow}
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
              {service.introHeading}
            </h2>
            <div
              className="mb-3"
              style={{ width: '58px', height: '3px', backgroundColor: '#a83735' }}
            />
            <p className="mb-3" style={{ color: '#474548', fontSize: '0.95rem', lineHeight: 1.65 }}>
              {service.introDescription}
            </p>

            <div className="row g-2 mb-4" style={{ fontSize: '0.9rem', color: '#1e1b18' }}>
              {service.highlights.map((highlight) => (
                <div key={highlight} className="col-12 col-sm-6 d-flex align-items-center gap-2">
                  <span style={{ color: '#a83735', fontWeight: 700 }}>&bull;</span>
                  <span>{highlight}</span>
                </div>
              ))}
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

        {/* Deliverables Grid */}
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
            What&rsquo;s Included
          </h2>
          <p className="mb-0" style={{ color: '#474548', fontSize: '0.92rem' }}>
            Tailored craftsmanship and reliable execution from start to finish
          </p>
        </div>

        <div className="row g-4 mb-5">
          {service.features.map((feature) => (
            <div key={feature.title} className="col-12 col-sm-6 col-lg-3">
              <ServiceCard
                img={feature.img}
                title={feature.title}
                subtitle={feature.subtitle}
                titleSize="0.96rem"
              />
            </div>
          ))}
        </div>

        {/* 4-Step Process Strip */}
        <div
          className="rounded-3 px-4 py-4 mb-5"
          style={{ backgroundColor: '#f6ede6', border: '1px solid #eadfd6' }}
        >
          <div className="row align-items-center text-center gy-3">
            {service.processSteps.map((step, index) => (
              <div key={step} className="col-6 col-md-3 position-relative">
                {index > 0 && (
                  <div
                    className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                    aria-hidden="true"
                    style={{
                      width: '1px',
                      height: '2.6rem',
                      backgroundColor: 'rgba(24, 38, 67, 0.2)',
                    }}
                  />
                )}
                <p
                  className="mb-1 fw-semibold"
                  style={{ color: '#a83735', fontSize: '0.8rem', letterSpacing: '0.1em' }}
                >
                  STEP 0{index + 1}
                </p>
                <p className="mb-0 fw-medium" style={{ color: '#182643', fontSize: '0.92rem' }}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Sub-Services Quick Links */}
        <div
          className="rounded-3 p-4 mb-5"
          style={{
            backgroundColor: '#faf5f1',
            border: '1px solid #efe6de',
          }}
        >
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
            <h3
              className="mb-0"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: '1.55rem',
                color: '#182643',
              }}
            >
              More in {categoryData.label}
            </h3>
            <Link
              to={categoryData.path}
              className="text-decoration-none fw-medium"
              style={{ color: '#a83735', fontSize: '0.86rem' }}
            >
              View Overview &rarr;
            </Link>
          </div>
          <div className="d-flex flex-wrap gap-2">
            {categoryData.items.map((item) => {
              const isActive = item.slug === service.slug
              return (
                <Link
                  key={item.slug}
                  to={`/services/${category}/${item.slug}`}
                  className="text-decoration-none rounded-pill px-3 py-1"
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 500 : 400,
                    backgroundColor: isActive ? '#a83735' : '#ffffff',
                    color: isActive ? '#ffffff' : '#182643',
                    border: isActive ? '1px solid #a83735' : '1px solid #e5dbd2',
                  }}
                >
                  {item.label}
                </Link>
              )
            })}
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
                {service.ctaHeading}
              </h2>
              <p
                className="mb-0 fst-italic"
                style={{
                  fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.05rem',
                  color: '#e3e6ed',
                }}
              >
                {service.ctaSubtext}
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

export default ServiceDetailPage
