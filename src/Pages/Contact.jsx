import { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import heroLivingRoom from '../assets/hero-living-room.jpg'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    city: '',
    propertyType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      city: '',
      propertyType: '',
      message: '',
    })
  }

  return (
    <div
      style={{
        backgroundColor: '#fffaf7',
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Hero Banner (matches Home page Hero aesthetic) */}
      <section
        className="position-relative w-100 d-flex align-items-center overflow-hidden"
        style={{ minHeight: 'clamp(220px, 32vh, 300px)' }}
      >
        <img
          src={heroLivingRoom}
          alt="Eleanor Interio studio"
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            objectFit: 'cover',
            objectPosition: 'center 42%',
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
                Contact Us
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
              <span style={{ color: '#a83735', fontWeight: 500 }}>Contact Us</span>
            </p>

            <p
              className="mb-0 fst-italic mx-auto"
              style={{
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
                color: '#1d2b44',
                maxWidth: '520px',
              }}
            >
              Let&rsquo;s design your dream space together &mdash; reach out for a free consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Details + Form */}
      <section className="container-fluid px-3 px-lg-5 py-5">
        <div className="row g-4 g-lg-5 align-items-stretch">
          {/* Left: Navy Contact Info Card */}
          <div className="col-12 col-lg-5">
            <div
              className="h-100 rounded-3 p-4 p-lg-5 d-flex flex-column justify-content-between text-white"
              style={{
                backgroundColor: '#182643',
                boxShadow: '0 12px 30px rgba(24, 38, 67, 0.14)',
              }}
            >
              <div>
                <h2
                  className="mb-2"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: 'clamp(1.9rem, 2.6vw, 2.4rem)',
                    color: '#f5f6f8',
                    lineHeight: 1.15,
                  }}
                >
                  Get in Touch
                </h2>
                <div
                  className="mb-3"
                  style={{ width: '56px', height: '3px', backgroundColor: '#a83735' }}
                />
                <p
                  className="fst-italic mb-4"
                  style={{
                    fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                    fontSize: '0.98rem',
                    color: '#e3e6ed',
                    lineHeight: 1.55,
                  }}
                >
                  Whether it&rsquo;s a single room makeover or a complete home interior, our team is
                  ready to help.
                </p>

                {/* Phone */}
                <div className="d-flex align-items-start gap-3 mb-4">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '44px',
                      height: '44px',
                      backgroundColor: 'rgba(168, 55, 53, 0.22)',
                      border: '1px solid rgba(185, 66, 63, 0.5)',
                      color: '#f5f6f8',
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                      <path
                        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="mb-1 text-uppercase"
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        color: 'rgba(245, 246, 248, 0.7)',
                      }}
                    >
                      Phone
                    </p>
                    <a
                      href="tel:+919876543210"
                      className="text-decoration-none fw-medium"
                      style={{ fontSize: '0.96rem', color: '#f5f6f8' }}
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="d-flex align-items-start gap-3 mb-4">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '44px',
                      height: '44px',
                      backgroundColor: 'rgba(168, 55, 53, 0.22)',
                      border: '1px solid rgba(185, 66, 63, 0.5)',
                      color: '#f5f6f8',
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M3 7l9 6 9-6"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="mb-1 text-uppercase"
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        color: 'rgba(245, 246, 248, 0.7)',
                      }}
                    >
                      Email
                    </p>
                    <a
                      href="mailto:hello@eleanorinterio.com"
                      className="text-decoration-none fw-medium"
                      style={{ fontSize: '0.96rem', color: '#f5f6f8' }}
                    >
                      hello@eleanorinterio.com
                    </a>
                  </div>
                </div>

                {/* Studio Address */}
                <div className="d-flex align-items-start gap-3 mb-4">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '44px',
                      height: '44px',
                      backgroundColor: 'rgba(168, 55, 53, 0.22)',
                      border: '1px solid rgba(185, 66, 63, 0.5)',
                      color: '#f5f6f8',
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                      <path
                        d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="mb-1 text-uppercase"
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        color: 'rgba(245, 246, 248, 0.7)',
                      }}
                    >
                      Design Studio
                    </p>
                    <p className="mb-0" style={{ fontSize: '0.94rem', color: '#f5f6f8', lineHeight: 1.5 }}>
                      24, Design Avenue, Sector 18,
                      <br />
                      Gurugram, Haryana 122015
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '44px',
                      height: '44px',
                      backgroundColor: 'rgba(168, 55, 53, 0.22)',
                      border: '1px solid rgba(185, 66, 63, 0.5)',
                      color: '#f5f6f8',
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                      <path
                        d="M12 7v5l3 2"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="mb-1 text-uppercase"
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        color: 'rgba(245, 246, 248, 0.7)',
                      }}
                    >
                      Working Hours
                    </p>
                    <p className="mb-0" style={{ fontSize: '0.94rem', color: '#f5f6f8', lineHeight: 1.5 }}>
                      Mon &ndash; Sat: 10:00 AM &ndash; 7:00 PM
                      <br />
                      <span style={{ color: 'rgba(245, 246, 248, 0.72)', fontSize: '0.86rem' }}>
                        Sunday: By Appointment
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Divider & Social Icons */}
              <div
                className="pt-4 mt-4 d-flex align-items-center justify-content-between flex-wrap gap-3"
                style={{ borderTop: '1px solid rgba(255, 255, 255, 0.25)' }}
              >
                <span
                  className="text-uppercase"
                  style={{
                    fontSize: '0.74rem',
                    letterSpacing: '0.18em',
                    color: '#e3e6ed',
                  }}
                >
                  Follow Us
                </span>
                <div className="d-flex align-items-center gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-white d-inline-flex"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="text-white d-inline-flex"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                  </a>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest"
                    className="text-white d-inline-flex"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-white d-inline-flex"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.339 18.337H5.667v-8.59h2.672v8.59zM7.003 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.763h-2.669V14.16c0-.996-.018-2.277-1.388-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248h-2.667v-8.59h2.56v1.174h.037c.355-.675 1.227-1.387 2.524-1.387 2.704 0 3.203 1.778 3.203 4.092v4.71z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Consultation Form Card */}
          <div className="col-12 col-lg-7">
            <div
              className="h-100 rounded-3 p-4 p-lg-5"
              style={{
                backgroundColor: '#faf5f1',
                border: '1px solid #f0e8e2',
                boxShadow: '0 8px 24px rgba(24, 38, 67, 0.06)',
              }}
            >
              <h2
                className="mb-1"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontWeight: 600,
                  fontSize: 'clamp(1.9rem, 2.6vw, 2.4rem)',
                  color: '#182643',
                  lineHeight: 1.15,
                }}
              >
                Book a Free Consultation
              </h2>
              <p className="mb-4" style={{ fontSize: '0.9rem', color: '#474548' }}>
                Share your project details and our design team will get back to you within 24 hours.
              </p>

              {submitted && (
                <div
                  className="rounded-3 px-3 py-3 mb-4 d-flex align-items-center gap-2"
                  role="status"
                  style={{
                    backgroundColor: '#f6ede6',
                    border: '1px solid #eadfd6',
                    color: '#182643',
                    fontSize: '0.9rem',
                  }}
                >
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                    <circle cx="10" cy="10" r="8.5" stroke="#a83735" strokeWidth="1.6" />
                    <path
                      d="M6.5 10.2l2.3 2.3 4.7-4.8"
                      stroke="#a83735"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>
                    Thank you! Your consultation request has been received. We will contact you shortly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  {/* Full Name */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="contactName"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="contactName"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="form-control shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="contactPhone"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contactPhone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="form-control shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    />
                  </div>

                  {/* Email */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="contactEmail"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contactEmail"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="form-control shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    />
                  </div>

                  {/* Service Needed */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="contactService"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      Service Needed
                    </label>
                    <select
                      id="contactService"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="form-select shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    >
                      <option value="">Select a service</option>
                      <option value="Complete Home Interior">Complete Home Interior</option>
                      <option value="Walls & Paints">Walls &amp; Paints</option>
                      <option value="POP & Moulding">POP &amp; Moulding</option>
                      <option value="False Ceiling">False Ceiling</option>
                      <option value="Modular Wardrobes">Modular Wardrobes</option>
                      <option value="Modular Kitchens">Modular Kitchens</option>
                      <option value="Stone Installation, Tilings & Carpeting">
                        Stone Installation, Tilings &amp; Carpeting
                      </option>
                      <option value="Pillows & Cushions">Pillows &amp; Cushions</option>
                    </select>
                  </div>

                  {/* City / Location */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="contactCity"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      City / Location
                    </label>
                    <input
                      id="contactCity"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Gurugram, Delhi, Noida"
                      className="form-control shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    />
                  </div>

                  {/* Property Type */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="contactProperty"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      Property Type
                    </label>
                    <select
                      id="contactProperty"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      className="form-select shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    >
                      <option value="">Select property type</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Villa / Independent House">Villa / Independent House</option>
                      <option value="Office / Commercial">Office / Commercial</option>
                      <option value="Renovation">Renovation</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="col-12">
                    <label
                      htmlFor="contactMessage"
                      className="form-label mb-1 fw-medium"
                      style={{ fontSize: '0.84rem', color: '#1e1b18' }}
                    >
                      Tell us about your space *
                    </label>
                    <textarea
                      id="contactMessage"
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your requirements, preferred style, timeline, or budget..."
                      className="form-control shadow-none py-2 px-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5dbd2',
                        color: '#1e1b18',
                        fontSize: '0.9rem',
                        borderRadius: '0.5rem',
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="col-12 pt-2">
                    <button
                      type="submit"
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
                      <span>Send Message</span>
                      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                        <path
                          d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Highlights Bar (matches Home page Why Choose bar) */}
        <div
          className="rounded-3 px-4 py-4 my-5"
          style={{
            backgroundColor: '#f6ede6',
            border: '1px solid #eadfd6',
          }}
        >
          <div className="row align-items-center text-center gy-3">
            <div className="col-6 col-md-3 position-relative" style={{ color: '#182643' }}>
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none" className="mb-2" aria-hidden="true">
                <path
                  d="M7 10h22v14H15l-5 4v-4H7V10z"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="M13 15h10M13 19h6" stroke="#182643" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <p className="mb-0" style={{ fontSize: '0.86rem', fontWeight: 500 }}>
                Free Consultation
              </p>
            </div>

            <div className="col-6 col-md-3 position-relative" style={{ color: '#182643' }}>
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.8rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none" className="mb-2" aria-hidden="true">
                <circle cx="18" cy="18" r="12" stroke="#182643" strokeWidth="1.7" />
                <path
                  d="M18 11v7l4.5 3"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mb-0" style={{ fontSize: '0.86rem', fontWeight: 500 }}>
                24-Hour Response
              </p>
            </div>

            <div className="col-6 col-md-3 position-relative" style={{ color: '#182643' }}>
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.8rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none" className="mb-2" aria-hidden="true">
                <path
                  d="M6 17l12-10 12 10M9 15v13h18V15"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M15 28v-7h6v7" stroke="#182643" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
              <p className="mb-0" style={{ fontSize: '0.86rem', fontWeight: 500 }}>
                On-Site Measurement
              </p>
            </div>

            <div className="col-6 col-md-3 position-relative" style={{ color: '#182643' }}>
              <div
                className="d-none d-md-block position-absolute start-0 top-50 translate-middle-y"
                aria-hidden="true"
                style={{ width: '1px', height: '2.8rem', backgroundColor: 'rgba(24, 38, 67, 0.2)' }}
              />
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none" className="mb-2" aria-hidden="true">
                <path
                  d="M18 5l10 4v8c0 6.5-4.3 11.4-10 14-5.7-2.6-10-7.5-10-14V9l10-4z"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.5 18l3 3 6-6"
                  stroke="#182643"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mb-0" style={{ fontSize: '0.86rem', fontWeight: 500 }}>
                Transparent Pricing
              </p>
            </div>
          </div>
        </div>

        {/* Studio Map Section */}
        <div
          className="rounded-3 overflow-hidden"
          style={{
            border: '1px solid #f0e8e2',
            boxShadow: '0 8px 24px rgba(24, 38, 67, 0.07)',
          }}
        >
          <iframe
            title="Eleanor Interio Studio Location"
            src="https://www.google.com/maps?q=Sector+18,+Gurugram,+Haryana&output=embed"
            width="100%"
            height="340"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  )
}

export default Contact
