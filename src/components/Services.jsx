import 'bootstrap/dist/css/bootstrap.min.css'
import { Link } from 'react-router-dom'
import ServiceCard from './ServiceCard.jsx'
import wallsImg from '../assets/service-walls-paints.jpg'
import popImg from '../assets/service-pop-moulding.jpg'
import wardrobesImg from '../assets/service-wardrobes.jpg'
import kitchensImg from '../assets/service-kitchens.jpg'
import stoneImg from '../assets/service-stone-tilings.jpg'
import cushionsImg from '../assets/service-cushions.jpg'
import palmPlant from '../assets/get-inspired-palm.jpg'

const Services = () => {
  return (
    <section
      id="services"
      className="w-100 py-5"
      style={{
        backgroundColor: '#fffaf7',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
      }}
    >
      <div className="container-fluid px-3 px-lg-5">
        {/* Heading: Our Services */}
        <div className="text-center mb-4">
          <div className="d-flex align-items-center justify-content-center gap-3 gap-md-4 mb-1">
            <span
              className="d-none d-sm-block flex-grow-1"
              aria-hidden="true"
              style={{
                maxWidth: '240px',
                height: '1px',
                backgroundColor: 'rgba(24, 38, 67, 0.28)',
              }}
            />
            <h2
              className="mb-0 text-nowrap"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: 'clamp(2.1rem, 3.4vw, 2.9rem)',
                color: '#182643',
                letterSpacing: '-0.01em',
              }}
            >
              Our Services
            </h2>
            <span
              className="d-none d-sm-block flex-grow-1"
              aria-hidden="true"
              style={{
                maxWidth: '240px',
                height: '1px',
                backgroundColor: 'rgba(24, 38, 67, 0.28)',
              }}
            />
          </div>
          <p
            className="mb-0"
            style={{
              color: '#1d2b44',
              fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)',
              fontWeight: 400,
            }}
          >
            Complete Interior Solutions Under One Roof
          </p>
        </div>

        {/* 7 Service Cards Row */}
        <div className="row g-3 mb-4 mb-lg-5">
          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img={wallsImg}
              alt="Walls and Paints"
              title="Walls & Paints"
              subtitle="Premium paints, perfect finishes"
            />
          </div>

          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img="https://cms.interiorcompany.com/wp-content/uploads/2024/11/complete-wall-pop-moulded-design.jpg"
              alt="POP and Moulding"
              title="POP & Moulding"
              subtitle="Elegant wall designs for timeless beauty"
            />
          </div>

          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img="https://img.interiorcompany.com/interior/webproduct/184638709053547344642.png?aio=w-768;"
              alt="False Ceiling"
              title="False Ceiling"
              subtitle="Modern ceilings, smarter spaces"
            />
          </div>

          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img="https://5.imimg.com/data5/SELLER/Default/2026/1/578840553/JM/XK/LD/151050990/modular-wardrobe-insatallation-service-1000x1000.jpeg"
              alt="Modular Wardrobes"
              title="Modular Wardrobes"
              subtitle="Stylish storage, built to last"
            />
          </div>

          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img="https://www.nobroker.in/blog/wp-content/uploads/2026/02/Generic-Modular-Kitchen-Design.webp"
              alt="Modular Kitchens"
              title="Modular Kitchens"
              subtitle="Beautiful kitchens, better living"
            />
          </div>

          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img="https://fancyhouse-design.com/wp-content/uploads/2023/11/In-this-large-living-room-interior-design-stone-cladding-adds-a-rustic-charm-to-the-space.jpg"
              alt="Stone Installation, Tilings and Carpeting"
              title="Stone Installation, Tilings & Carpeting"
              subtitle="Durable surfaces, elegant spaces"
              titleSize="0.84rem"
            />
          </div>

          <div className="col-6 col-sm-4 col-lg-3 col-xl">
            <ServiceCard
              img={cushionsImg}
              alt="Pillows and Cushions"
              title="Pillows & Cushions"
              subtitle="Add comfort, add character"
            />
          </div>
        </div>

        {/* Why Choose Eleanor Interio? Bar */}
        <div
          className="rounded-3 px-4 py-4 mb-4 mb-lg-5"
          style={{
            backgroundColor: '#f6ede6',
            border: '1px solid #eadfd6',
          }}
        >
          <div className="row align-items-center gy-4">
            {/* Left Heading */}
            <div className="col-12 col-lg-auto pe-lg-4 text-center text-lg-start">
              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(1.65rem, 2.3vw, 2.1rem)',
                  lineHeight: 1.12,
                  color: '#182643',
                }}
              >
                Why Choose
                <br />
                Eleanor Interio?
              </h3>
              <div
                className="mx-auto mx-lg-0"
                style={{ width: '58px', height: '3px', backgroundColor: '#a83735' }}
              />
            </div>

            {/* Feature Items */}
            <div className="col-12 col-lg">
              <div className="row align-items-center text-center gy-3">
                {/* 1. Elegant Designs */}
                <div
                  className="col-6 col-sm-4 col-md position-relative"
                  style={{ color: '#182643' }}
                >
                  <div
                    className="d-none d-lg-block position-absolute start-0 top-50 translate-middle-y"
                    aria-hidden="true"
                    style={{
                      width: '1px',
                      height: '3.2rem',
                      backgroundColor: 'rgba(24, 38, 67, 0.2)',
                    }}
                  />
                  <svg
                    viewBox="0 0 36 36"
                    width="34"
                    height="34"
                    fill="none"
                    className="mb-2"
                    aria-hidden="true"
                  >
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
                  <p className="mb-0" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                    Elegant Designs
                  </p>
                </div>

                {/* 2. Premium Quality */}
                <div
                  className="col-6 col-sm-4 col-md position-relative"
                  style={{ color: '#182643' }}
                >
                  <div
                    className="d-none d-lg-block position-absolute start-0 top-50 translate-middle-y"
                    aria-hidden="true"
                    style={{
                      width: '1px',
                      height: '3.2rem',
                      backgroundColor: 'rgba(24, 38, 67, 0.2)',
                    }}
                  />
                  <svg
                    viewBox="0 0 36 36"
                    width="34"
                    height="34"
                    fill="none"
                    className="mb-2"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="5" stroke="#182643" strokeWidth="1.7" />
                    <path
                      d="M18 4l2.2 3.1 3.8-.5.9 3.7 3.5 1.5-.8 3.7 2.5 2.8-2.5 2.8.8 3.7-3.5 1.5-.9 3.7-3.8-.5L18 32l-2.2-3.1-3.8.5-.9-3.7-3.5-1.5.8-3.7L5.9 18l2.5-2.8-.8-3.7 3.5-1.5.9-3.7 3.8.5L18 4z"
                      stroke="#182643"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="mb-0" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                    Premium Quality
                  </p>
                </div>

                {/* 3. End-to-End Solutions */}
                <div
                  className="col-6 col-sm-4 col-md position-relative"
                  style={{ color: '#182643' }}
                >
                  <div
                    className="d-none d-lg-block position-absolute start-0 top-50 translate-middle-y"
                    aria-hidden="true"
                    style={{
                      width: '1px',
                      height: '3.2rem',
                      backgroundColor: 'rgba(24, 38, 67, 0.2)',
                    }}
                  />
                  <svg
                    viewBox="0 0 36 36"
                    width="34"
                    height="34"
                    fill="none"
                    className="mb-2"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 17L15 7l10 10M8 15v14h20V16"
                      stroke="#182643"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 13l4.5-4.5L32 15v14h-4M13 29v-7h5v7"
                      stroke="#182643"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="mb-0" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                    End-to-End Solutions
                  </p>
                </div>

                {/* 4. On-Time Delivery */}
                <div
                  className="col-6 col-sm-4 col-md position-relative"
                  style={{ color: '#182643' }}
                >
                  <div
                    className="d-none d-lg-block position-absolute start-0 top-50 translate-middle-y"
                    aria-hidden="true"
                    style={{
                      width: '1px',
                      height: '3.2rem',
                      backgroundColor: 'rgba(24, 38, 67, 0.2)',
                    }}
                  />
                  <svg
                    viewBox="0 0 36 36"
                    width="34"
                    height="34"
                    fill="none"
                    className="mb-2"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 16l6-6 6 2 5-3 9 7-4 5-3-2-5 5a2.5 2.5 0 0 1-3.5 0l-1.5-1.5M9 21l4 4"
                      stroke="#182643"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 12l3 3a2 2 0 0 1-2.8 2.8L15 15.6"
                      stroke="#182643"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="mb-0" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                    On-Time Delivery
                  </p>
                </div>

                {/* 5. Customer First */}
                <div
                  className="col-6 col-sm-4 col-md position-relative mx-auto"
                  style={{ color: '#182643' }}
                >
                  <div
                    className="d-none d-lg-block position-absolute start-0 top-50 translate-middle-y"
                    aria-hidden="true"
                    style={{
                      width: '1px',
                      height: '3.2rem',
                      backgroundColor: 'rgba(24, 38, 67, 0.2)',
                    }}
                  />
                  <svg
                    viewBox="0 0 36 36"
                    width="34"
                    height="34"
                    fill="none"
                    className="mb-2"
                    aria-hidden="true"
                  >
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
                  <p className="mb-0" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                    Customer First
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Get Inspired Section */}
        <div id="designs" className="position-relative">
          {/* Subtle Soft Shadow strictly behind the right-side plant */}
          <div
            className="d-none d-lg-block position-absolute end-0 bottom-0"
            aria-hidden="true"
            style={{
              width: '28%',
              height: '115%',
              background:
                'radial-gradient(ellipse at 92% 65%, rgba(196, 179, 158, 0.36) 0%, rgba(214, 201, 185, 0.16) 40%, rgba(255, 250, 247, 0) 74%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Decorative Palm Plant on Right Edge */}
          <img
            src={palmPlant}
            alt=""
            aria-hidden="true"
            className="d-none d-lg-block position-absolute bottom-0 end-0 h-100"
            style={{
              width: 'auto',
              maxWidth: '24%',
              objectFit: 'contain',
              objectPosition: 'right bottom',
              mixBlendMode: 'multiply',
              filter: 'brightness(1.07) contrast(1.06)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          <div className="row align-items-center g-4 position-relative" style={{ zIndex: 1 }}>
            {/* Left: 3 Portfolio Photos */}
            <div className="col-12 col-lg-8">
              <div className="row g-3">
                <div className="col-12 col-sm-4">
                  <img
                    src="https://cdn.homedit.com/wp-content/uploads/scandinavian-design/12-Scandinavian-Bedroom-Design-Options-to-Help-You-Get-Cozy.jpg"
                    alt="Luxury bedroom interior by Eleanor Interio"
                    className="w-100 rounded-3"
                    style={{
                      aspectRatio: '4 / 3',
                      objectFit: 'cover',
                      filter: 'brightness(1.1) contrast(1.05) saturate(1.1)',
                      boxShadow: '0 4px 14px rgba(24, 38, 67, 0.08)',
                    }}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <img
                    src="https://www.mydomaine.com/thmb/atbv3TwZcLzoI3IrbQ9hn03lbqw=/2500x0/filters:no_upscale():strip_icc()/2023-kitchen-design-trends-7-laura-brophy-interiors-morningtide-75449efee3464adfaafb7ec6b49682bb.jpeg"
                    alt="Modern dark sage modular kitchen by Eleanor Interio"
                    className="w-100 rounded-3"
                    style={{
                      aspectRatio: '4 / 3',
                      objectFit: 'cover',
                      filter: 'brightness(1.1) contrast(1.05) saturate(1.1)',
                      boxShadow: '0 4px 14px rgba(24, 38, 67, 0.08)',
                    }}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <img
                    src="https://images.sofology.co.uk/dpr_auto/f_auto,c_limit,w_3840,q_auto/ProductMedia/LifeStyle/SKU001463563.jpg"
                    alt="Minimalist living room wall moulding by Eleanor Interio"
                    className="w-100 rounded-3"
                    style={{
                      aspectRatio: '4 / 3',
                      objectFit: 'cover',
                      filter: 'brightness(1.1) contrast(1.05) saturate(1.1)',
                      boxShadow: '0 4px 14px rgba(24, 38, 67, 0.08)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Text & CTA Button */}
            <div className="col-12 col-lg-4 text-center text-lg-start ps-lg-4 pe-lg-5">
              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(2.1rem, 3vw, 2.7rem)',
                  color: '#182643',
                  lineHeight: 1.1,
                }}
              >
                Get Inspired
              </h3>
              <p
                className="mb-4 mx-auto mx-lg-0"
                style={{
                  color: '#1d2b44',
                  fontSize: '0.94rem',
                  lineHeight: 1.55,
                  maxWidth: '280px',
                }}
              >
                Explore our design ideas and see how Eleanor Interio can transform your space.
              </p>
              <Link
                to="/designs"
                className="btn rounded-pill border-0 text-white fw-medium d-inline-flex align-items-center gap-2 px-4"
                style={{
                  backgroundColor: '#182643',
                  fontSize: '0.9rem',
                  letterSpacing: '0.015em',
                  paddingTop: '0.78rem',
                  paddingBottom: '0.78rem',
                  boxShadow: '0 6px 16px rgba(24, 38, 67, 0.22)',
                }}
              >
                <span>View Our Portfolio</span>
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
      </div>
    </section>
  )
}

export default Services
