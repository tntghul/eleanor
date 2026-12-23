import { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import ServiceCard from '../components/ServiceCard.jsx'
import heroLivingRoom from '../assets/hero-living-room.jpg'
import portfolioBedroom from '../assets/portfolio-bedroom.jpg'
import portfolioKitchen from '../assets/portfolio-kitchen.jpg'
import portfolioLiving from '../assets/portfolio-living.jpg'
import wardrobesImg from '../assets/service-wardrobes.jpg'
import kitchensImg from '../assets/service-kitchens.jpg'
import popImg from '../assets/service-pop-moulding.jpg'
import ceilingImg from '../assets/service-false-ceiling.jpg'
import stoneImg from '../assets/service-stone-tilings.jpg'

const OurDesigns = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedDesign, setSelectedDesign] = useState(null)

  const showCategory = (category) => activeCategory === 'All' || activeCategory === category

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
        style={{ minHeight: 'clamp(220px, 32vh, 300px)' }}
      >
        <img
          src={portfolioLiving}
          alt="Eleanor Interio design showcase"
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
                Our Designs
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
              <span style={{ color: '#a83735', fontWeight: 500 }}>Our Designs</span>
            </p>

            <p
              className="mb-0 fst-italic mx-auto"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
                color: '#1d2b44',
                maxWidth: '540px',
              }}
            >
              Timeless interiors crafted with warmth, elegance, and thoughtful detail.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Design Gallery */}
      <section className="container-fluid px-3 px-lg-5 py-5">
        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap justify-content-center gap-2 gap-sm-3 mb-4 mb-lg-5">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className="btn rounded-pill px-4 py-2 fw-medium"
            style={{
              backgroundColor: activeCategory === 'All' ? '#182643' : '#faf5f1',
              color: activeCategory === 'All' ? '#ffffff' : '#182643',
              border: activeCategory === 'All' ? '1px solid #182643' : '1px solid #e5dbd2',
              fontSize: '0.86rem',
            }}
          >
            All Designs
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('Living Room')}
            className="btn rounded-pill px-4 py-2 fw-medium"
            style={{
              backgroundColor: activeCategory === 'Living Room' ? '#182643' : '#faf5f1',
              color: activeCategory === 'Living Room' ? '#ffffff' : '#182643',
              border: activeCategory === 'Living Room' ? '1px solid #182643' : '1px solid #e5dbd2',
              fontSize: '0.86rem',
            }}
          >
            Living Room
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('Bedroom')}
            className="btn rounded-pill px-4 py-2 fw-medium"
            style={{
              backgroundColor: activeCategory === 'Bedroom' ? '#182643' : '#faf5f1',
              color: activeCategory === 'Bedroom' ? '#ffffff' : '#182643',
              border: activeCategory === 'Bedroom' ? '1px solid #182643' : '1px solid #e5dbd2',
              fontSize: '0.86rem',
            }}
          >
            Bedroom
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('Kitchen')}
            className="btn rounded-pill px-4 py-2 fw-medium"
            style={{
              backgroundColor: activeCategory === 'Kitchen' ? '#182643' : '#faf5f1',
              color: activeCategory === 'Kitchen' ? '#ffffff' : '#182643',
              border: activeCategory === 'Kitchen' ? '1px solid #182643' : '1px solid #e5dbd2',
              fontSize: '0.86rem',
            }}
          >
            Kitchen
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('Wardrobes')}
            className="btn rounded-pill px-4 py-2 fw-medium"
            style={{
              backgroundColor: activeCategory === 'Wardrobes' ? '#182643' : '#faf5f1',
              color: activeCategory === 'Wardrobes' ? '#ffffff' : '#182643',
              border: activeCategory === 'Wardrobes' ? '1px solid #182643' : '1px solid #e5dbd2',
              fontSize: '0.86rem',
            }}
          >
            Wardrobes
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('Walls & Ceilings')}
            className="btn rounded-pill px-4 py-2 fw-medium"
            style={{
              backgroundColor: activeCategory === 'Walls & Ceilings' ? '#182643' : '#faf5f1',
              color: activeCategory === 'Walls & Ceilings' ? '#ffffff' : '#182643',
              border:
                activeCategory === 'Walls & Ceilings'
                  ? '1px solid #182643'
                  : '1px solid #e5dbd2',
              fontSize: '0.86rem',
            }}
          >
            Walls &amp; Ceilings
          </button>
        </div>

        {/* Reusable ServiceCard Grid */}
        <div className="row g-4">
          {showCategory('Living Room') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: heroLivingRoom,
                  title: 'Modern Luxe Living Room',
                  category: 'Living Room',
                  description:
                    'Warm paneled walls, brushed-brass sconces, abstract navy and crimson artwork, and sunlit sheer drapery.',
                })
              }
            >
              <ServiceCard
                img={heroLivingRoom}
                title="Modern Luxe Living Room"
                subtitle="Living Room • Warm contemporary elegance"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Bedroom') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: portfolioBedroom,
                  title: 'Royal Paneled Master Suite',
                  category: 'Bedroom',
                  description:
                    'Upholstered cream headboard framed by classic wall moulding, hanging glass pendants, and navy velvet seating.',
                })
              }
            >
              <ServiceCard
                img={portfolioBedroom}
                title="Royal Paneled Master Suite"
                subtitle="Bedroom • Plush comfort & soft lighting"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Kitchen') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: portfolioKitchen,
                  title: 'Sage & Brass Island Kitchen',
                  category: 'Kitchen',
                  description:
                    'Matte charcoal-sage shaker cabinetry paired with a white marble island, brass pendants, and warm leather stools.',
                })
              }
            >
              <ServiceCard
                img={portfolioKitchen}
                title="Sage & Brass Island Kitchen"
                subtitle="Kitchen • Functional luxury layout"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Living Room') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: portfolioLiving,
                  title: 'Serene Minimalist Lounge',
                  category: 'Living Room',
                  description:
                    'Calm taupe linen seating anchored by warm LED cove lighting, textured neutral art, and detailed wall trims.',
                })
              }
            >
              <ServiceCard
                img={portfolioLiving}
                title="Serene Minimalist Lounge"
                subtitle="Living Room • Calm neutral palette"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Wardrobes') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: wardrobesImg,
                  title: 'Walnut & Fluted Wardrobe',
                  category: 'Wardrobes',
                  description:
                    'Floor-to-ceiling modular storage blending matte walnut wood, taupe panels, tinted mirror, and an illuminated dresser niche.',
                })
              }
            >
              <ServiceCard
                img={wardrobesImg}
                title="Walnut & Fluted Wardrobe"
                subtitle="Wardrobes • Smart bespoke storage"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Kitchen') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: kitchensImg,
                  title: 'Warm Oak Modular Kitchen',
                  category: 'Kitchen',
                  description:
                    'Minimalist L-shaped modular kitchen with oak upper cabinetry, sage-grey base units, and a waterfall marble island.',
                })
              }
            >
              <ServiceCard
                img={kitchensImg}
                title="Warm Oak Modular Kitchen"
                subtitle="Kitchen • Clean sunlit design"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Walls & Ceilings') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: popImg,
                  title: 'Classic Moulding Parlor',
                  category: 'Walls & Ceilings',
                  description:
                    'Intricate cream POP wall frames and crown ceiling moulding enhancing a bright window-seat reading lounge.',
                })
              }
            >
              <ServiceCard
                img={popImg}
                title="Classic Moulding Parlor"
                subtitle="Walls & Ceilings • Timeless POP detailing"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Walls & Ceilings') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: ceilingImg,
                  title: 'Cove LED Stepped Ceiling',
                  category: 'Walls & Ceilings',
                  description:
                    'Contemporary multi-level false ceiling with crisp black linear trims and warm indirect golden cove illumination.',
                })
              }
            >
              <ServiceCard
                img="https://cms.interiorcompany.com/wp-content/uploads/2022/04/false-ceiling-meaning-and-concept.jpg"
                title="Cove LED Stepped Ceiling"
                subtitle="Walls & Ceilings • Ambient recessed lighting"
                titleSize="1rem"
              />
            </div>
          )}

          {showCategory('Walls & Ceilings') && (
            <div
              className="col-12 col-sm-6 col-lg-4"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setSelectedDesign({
                  img: stoneImg,
                  title: 'Book-Matched Marble Suite',
                  category: 'Walls & Ceilings',
                  description:
                    'Large-format beige veined marble slabs paired with matte porcelain floor tiles and soft woven carpeting.',
                })
              }
            >
              <ServiceCard
                img={stoneImg}
                title="Book-Matched Marble Suite"
                subtitle="Walls & Ceilings • Stone & tiling finishes"
                titleSize="1rem"
              />
            </div>
          )}
        </div>

        {/* Signature Numbers Bar (matches Home Why Choose bar) */}
        <div
          className="rounded-3 px-4 py-4 my-5"
          style={{
            backgroundColor: '#f6ede6',
            border: '1px solid #eadfd6',
          }}
        >
          <div className="row align-items-center text-center gy-3">
            <div className="col-6 col-md-3 position-relative">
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
                Projects Completed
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
                Years of Experience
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
                Happy Homeowners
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
                100%
              </p>
              <p className="mb-0" style={{ fontSize: '0.84rem', color: '#474548' }}>
                Customized Designs
              </p>
            </div>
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
                  lineHeight: 1.15,
                }}
              >
                Love one of these styles?
              </h2>
              <p
                className="mb-0 fst-italic"
                style={{
                  fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                  fontSize: '1.05rem',
                  color: '#e3e6ed',
                }}
              >
                Book a free consultation and our designers will tailor it for your home.
              </p>
            </div>
            <div className="col-12 col-lg-4 d-flex justify-content-center justify-content-lg-end">
              <Link
                to="/contact"
                className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
                style={{
                  background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                  fontSize: '0.92rem',
                  letterSpacing: '0.015em',
                  paddingTop: '0.8rem',
                  paddingBottom: '0.8rem',
                  boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                }}
              >
                <span>Get a Free Consultation</span>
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

      {/* Lightbox Modal Preview */}
      {selectedDesign && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          role="dialog"
          aria-modal="true"
          aria-label={selectedDesign.title}
          onClick={() => setSelectedDesign(null)}
          style={{
            backgroundColor: 'rgba(24, 38, 67, 0.78)',
            zIndex: 1050,
          }}
        >
          <div
            className="rounded-3 overflow-hidden position-relative w-100"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '760px',
              backgroundColor: '#faf5f1',
              border: '1px solid #f0e8e2',
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.35)',
            }}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setSelectedDesign(null)}
              className="btn border-0 rounded-circle position-absolute top-0 end-0 m-3 d-inline-flex align-items-center justify-content-center text-white"
              style={{
                width: '36px',
                height: '36px',
                backgroundColor: 'rgba(24, 38, 67, 0.85)',
                zIndex: 2,
                fontSize: '1.25rem',
                lineHeight: 1,
              }}
            >
              &times;
            </button>

            <img
              src={selectedDesign.img}
              alt={selectedDesign.title}
              className="w-100"
              style={{
                maxHeight: '440px',
                objectFit: 'cover',
                filter: 'brightness(1.08) contrast(1.04) saturate(1.08)',
              }}
            />
            <div className="p-4">
              <p
                className="text-uppercase mb-1 fw-medium"
                style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: '#a83735' }}
              >
                {selectedDesign.category}
              </p>
              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: '1.85rem',
                  color: '#182643',
                }}
              >
                {selectedDesign.title}
              </h3>
              <p className="mb-3" style={{ fontSize: '0.92rem', color: '#474548', lineHeight: 1.55 }}>
                {selectedDesign.description}
              </p>
              <Link
                to="/contact"
                onClick={() => setSelectedDesign(null)}
                className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
                style={{
                  background: 'linear-gradient(180deg, #b5403b 0%, #a83735 100%)',
                  fontSize: '0.88rem',
                  paddingTop: '0.72rem',
                  paddingBottom: '0.72rem',
                }}
              >
                <span>Book This Style</span>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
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
      )}
    </div>
  )
}

export default OurDesigns
