import 'bootstrap/dist/css/bootstrap.min.css'

const ServiceCard = ({ img, alt, title, subtitle, titleSize = '0.88rem' }) => {
  return (
    <div
      className="card h-100 rounded-3 overflow-hidden text-center"
      style={{
        backgroundColor: '#faf5f1',
        border: '1px solid #f0e8e2',
        boxShadow: '0 4px 14px rgba(24, 38, 67, 0.06)',
      }}
    >
      <img
        src={img}
        alt={alt || title}
        className="w-100"
        style={{
          aspectRatio: '1 / 1',
          objectFit: 'cover',
          filter: 'brightness(1.1) contrast(1.05) saturate(1.1)',
        }}
      />
      <div className="card-body px-2 py-3">
        <h3
          className="mb-1 fw-semibold"
          style={{ fontSize: titleSize, color: '#1e1b18', lineHeight: 1.25 }}
        >
          {title}
        </h3>
        <p
          className="mb-0 fst-italic"
          style={{ fontSize: '0.76rem', color: '#474548', lineHeight: 1.35 }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  )
}

export default ServiceCard
