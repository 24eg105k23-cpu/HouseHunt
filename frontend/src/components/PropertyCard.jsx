import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  const defaultImage = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80';
  const imageUrl = property.images && property.images.length > 0 ? property.images[0] : defaultImage;

  return (
    <div className="card h-100 shadow-sm border-0 border-bottom border-primary border-3">
      <img 
        src={imageUrl} 
        className="card-img-top" 
        alt={property.title} 
        style={{ height: '220px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate fw-bold" title={property.title}>{property.title}</h5>
        <h6 className="card-subtitle mb-3 text-primary fw-bold fs-5">${property.price.toLocaleString()}/mo</h6>
        <p className="card-text text-muted small mb-3 text-truncate">
          📍 {property.address?.city}, {property.address?.state}
        </p>
        <div className="d-flex justify-content-between mb-4 small bg-light p-2 rounded">
          <span>🛏️ {property.bedrooms} Beds</span>
          <span>🛁 {property.bathrooms} Baths</span>
          <span>📐 {property.area} sqft</span>
        </div>
        <div className="mt-auto">
          <Link to={`/properties/${property._id}`} className="btn btn-outline-primary w-100">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
