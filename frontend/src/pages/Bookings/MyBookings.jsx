import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyBookings, updateBookingStatus } from '../../services/bookingService';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    try {
      const data = await getMyBookings();
      setBookings(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch your bookings.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await updateBookingStatus(id, 'cancelled');
        fetchBookings();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to cancel booking');
      }
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed': return <span className="badge bg-success px-3 py-2 rounded-pill">Confirmed</span>;
      case 'pending': return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">Pending</span>;
      case 'cancelled': return <span className="badge bg-danger px-3 py-2 rounded-pill">Cancelled</span>;
      default: return <span className="badge bg-secondary px-3 py-2 rounded-pill">{status}</span>;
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

  return (
    <div className="container mt-4 mb-5">
      <h2 className="fw-bold mb-4 border-bottom pb-3">My Trips & Bookings</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {bookings.length === 0 && !error ? (
        <div className="text-center mt-5 p-5 bg-white rounded shadow-sm border">
          <div className="fs-1 mb-3">✈️</div>
          <h4 className="fw-bold">No trips booked... yet!</h4>
          <p className="text-muted mb-4">Time to dust off your bags and start planning your next adventure.</p>
          <Link to="/" className="btn btn-primary btn-lg px-4">Start Searching</Link>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-lg-2 g-4">
          {bookings.map(booking => (
            <div className="col" key={booking._id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="row g-0 h-100">
                  <div className="col-md-4">
                    <img 
                      src={booking.property?.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80'} 
                      className="img-fluid rounded-start h-100" 
                      alt="..." 
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="col-md-8">
                    <div className="card-body d-flex flex-column h-100">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title fw-bold text-truncate mb-0" title={booking.property?.title}>
                          {booking.property?.title}
                        </h5>
                        <div>{getStatusBadge(booking.status)}</div>
                      </div>
                      
                      <p className="card-text text-muted small mb-3">
                        📍 {booking.property?.address?.city}, {booking.property?.address?.state}
                      </p>
                      
                      <div className="bg-light p-2 rounded mb-3 small">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="text-muted">Check-In:</span>
                          <span className="fw-bold">{new Date(booking.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Check-Out:</span>
                          <span className="fw-bold">{new Date(booking.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="mt-auto d-flex justify-content-between align-items-center">
                        <span className="fw-bold text-primary fs-5">${booking.totalPrice.toLocaleString()}</span>
                        <div>
                          <Link to={`/properties/${booking.property?._id}`} className="btn btn-sm btn-outline-secondary me-2">View</Link>
                          {booking.status === 'pending' && (
                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleCancel(booking._id)}>Cancel</button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
