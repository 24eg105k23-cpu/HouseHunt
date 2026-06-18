import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getPropertyById } from '../services/propertyService';
import { createBooking, getMyBookings } from '../services/bookingService';
import { useAuth } from '../hooks/useAuth';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeBooking, setActiveBooking] = useState(null);
  
  // Booking Form State
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await getPropertyById(id);
        setProperty(data);
        setLoading(false);
      } catch (err) {
        setError('Property not found or unavailable.');
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  useEffect(() => {
    const fetchBookingStatus = async () => {
      if (user) {
        try {
          const bookings = await getMyBookings();
          const active = bookings.find(b => 
            b.property._id === id && 
            b.status === 'confirmed' && 
            new Date(b.endDate) > new Date()
          );
          if (active) {
            setActiveBooking(active);
            const nextDay = new Date(active.endDate);
            nextDay.setDate(nextDay.getDate() + 1);
            setCheckIn(nextDay.toISOString().split('T')[0]);
          }
        } catch (err) {
          console.error('Failed to fetch bookings status', err);
        }
      }
    };
    fetchBookingStatus();
  }, [id, user]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    setBookingError(null);
    setBookingLoading(true);

    try {
      await createBooking({
        property: id,
        startDate: checkIn,
        endDate: checkOut
      });
      alert(activeBooking ? 'Extension request sent successfully!' : 'Booking request sent successfully!');
      navigate('/my-bookings');
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Failed to create request');
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  const defaultImage = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80';
  const imageUrl = property.images && property.images.length > 0 ? property.images[0] : defaultImage;

  return (
    <div className="container mt-4 mb-5">
      <Link to="/" className="btn btn-outline-secondary mb-4">&larr; Back to Listings</Link>
      
      <div className="row">
        <div className="col-lg-8">
          <img 
            src={imageUrl} 
            alt={property.title} 
            className="img-fluid rounded shadow-sm mb-4 w-100" 
            style={{ maxHeight: '500px', objectFit: 'cover' }}
          />
          
          <h2 className="fw-bold mb-3">{property.title}</h2>
          <p className="text-muted fs-5 mb-4">
            📍 {property.address?.street}, {property.address?.city}, {property.address?.state} {property.address?.zipCode}
          </p>
          
          <h4 className="border-bottom pb-2 mb-3">Description</h4>
          <p className="mb-4 text-secondary" style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>{property.description}</p>
          
          <h4 className="border-bottom pb-2 mb-3">Amenities</h4>
          {property.amenities && property.amenities.length > 0 ? (
            <ul className="row row-cols-2 list-unstyled mb-4">
              {property.amenities.map((amenity, index) => (
                <li key={index} className="col mb-2 text-secondary">
                  ✅ {amenity}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No amenities listed.</p>
          )}
        </div>
        
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 bg-light sticky-top" style={{ top: '20px' }}>
            <div className="card-body p-4">
              <h3 className="card-title text-primary fw-bold mb-4">${property.price.toLocaleString()} <span className="fs-6 text-muted fw-normal">/ month</span></h3>
              
              <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                <div className="text-center">
                  <div className="fs-4 fw-bold">{property.bedrooms}</div>
                  <div className="text-muted small">Bedrooms</div>
                </div>
                <div className="text-center">
                  <div className="fs-4 fw-bold">{property.bathrooms}</div>
                  <div className="text-muted small">Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="fs-4 fw-bold">{property.area}</div>
                  <div className="text-muted small">Sq Ft</div>
                </div>
              </div>
              
              <div className="mt-4 mb-4">
                <h5 className="mb-3">Listed By</h5>
                <p className="mb-1 fw-bold fs-5">{property.landlord?.name}</p>
                <p className="text-muted small mb-1">{property.landlord?.email}</p>
                {property.contactNumber && (
                  <p className="text-muted small mb-0">📞 {property.contactNumber}</p>
                )}
              </div>

              {/* Booking Form */}
              {user && user._id === property.landlord?._id ? (
                <div className="bg-white p-4 rounded border text-center">
                  <div className="fs-1 mb-2">🏠</div>
                  <h5 className="fw-bold mb-2">Your Property</h5>
                  <p className="text-muted small mb-0">You cannot book your own property.</p>
                </div>
              ) : activeBooking ? (
                <div className="bg-white p-4 rounded border">
                  <div className="text-center mb-4">
                    <div className="fs-1 mb-2">🎉</div>
                    <h5 className="fw-bold mb-1">Your Active Trip</h5>
                    <p className="text-success small fw-bold">Confirmed until {new Date(activeBooking.endDate).toLocaleDateString()}</p>
                  </div>
                  
                  <hr/>
                  <h6 className="fw-bold mb-3 text-center">Need more time? Extend it!</h6>
                  {bookingError && <div className="alert alert-danger p-2 small">{bookingError}</div>}
                  
                  <form onSubmit={handleBooking}>
                    <div className="mb-2">
                      <label className="form-label small fw-bold text-muted">New Check-In Date</label>
                      <input 
                        type="date" 
                        className="form-control bg-light text-muted" 
                        value={checkIn} 
                        readOnly
                      />
                      <div className="form-text" style={{fontSize: '0.75rem'}}>Starts after your current trip ends</div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-bold text-muted">New Check-Out Date</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        value={checkOut} 
                        onChange={(e) => setCheckOut(e.target.value)} 
                        required 
                        min={checkIn}
                      />
                    </div>
                    <button type="submit" className="btn btn-outline-primary w-100 btn-lg fw-bold" disabled={bookingLoading}>
                      {bookingLoading ? 'Submitting...' : 'Request Extension'}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-white p-3 rounded border">
                  <h5 className="fw-bold mb-3">Request a Booking</h5>
                  {bookingError && <div className="alert alert-danger p-2 small">{bookingError}</div>}
                  
                  <form onSubmit={handleBooking}>
                    <div className="mb-2">
                      <label className="form-label small fw-bold text-muted">Check-In Date</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        value={checkIn} 
                        onChange={(e) => setCheckIn(e.target.value)} 
                        required 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-bold text-muted">Check-Out Date</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        value={checkOut} 
                        onChange={(e) => setCheckOut(e.target.value)} 
                        required 
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 btn-lg" disabled={bookingLoading}>
                      {bookingLoading ? 'Submitting...' : 'Send Request'}
                    </button>
                    {!user && <p className="text-muted small text-center mt-2 mb-0">You will be redirected to login.</p>}
                  </form>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
