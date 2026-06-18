import { useState, useEffect } from 'react';
import { getLandlordBookings, updateBookingStatus } from '../../services/bookingService';
import { Link } from 'react-router-dom';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    try {
      const data = await getLandlordBookings();
      setBookings(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch your received bookings.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || `Failed to update booking status to ${status}`);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed': return <span className="badge bg-success px-3 py-2 rounded-pill">Confirmed</span>;
      case 'completed': return <span className="badge bg-secondary px-3 py-2 rounded-pill">Completed</span>;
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
      <h2 className="fw-bold mb-4 border-bottom pb-3">Manage Received Bookings</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {bookings.length === 0 && !error ? (
        <div className="text-center mt-5 p-5 bg-white rounded shadow-sm border">
          <div className="fs-1 mb-3">📅</div>
          <h4 className="fw-bold">No bookings received yet.</h4>
          <p className="text-muted">Once someone requests to book your properties, they will appear here.</p>
        </div>
      ) : (
        <div className="table-responsive shadow-sm rounded border">
          <table className="table table-hover align-middle mb-0 bg-white">
            <thead className="table-light">
              <tr>
                <th className="py-3 px-4">Property</th>
                <th className="py-3">Tenant Details</th>
                <th className="py-3">Dates</th>
                <th className="py-3">Earnings</th>
                <th className="py-3">Status</th>
                <th className="text-end py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking._id}>
                  <td className="px-4">
                    <div className="fw-bold text-truncate" style={{ maxWidth: '200px' }} title={booking.property?.title}>
                      {booking.property?.title}
                    </div>
                    <Link to={`/properties/${booking.property?._id}`} className="small text-primary text-decoration-none" target="_blank">
                      View Listing <i className="bi bi-box-arrow-up-right ms-1"></i>
                    </Link>
                  </td>
                  <td>
                    <div className="fw-bold">{booking.tenant?.name}</div>
                    <div className="small text-muted">{booking.tenant?.email}</div>
                  </td>
                  <td>
                    <div className="small">
                      <span className="text-muted d-block">In: {new Date(booking.startDate).toLocaleDateString()}</span>
                      <span className="text-muted d-block">Out: {new Date(booking.endDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="fw-bold text-success">${booking.totalPrice.toLocaleString()}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td className="text-end px-4">
                    {booking.status === 'pending' && (
                      <>
                        <button className="btn btn-sm btn-success me-2 px-3 shadow-sm" onClick={() => handleStatusUpdate(booking._id, 'confirmed')}>
                          Confirm
                        </button>
                        <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleStatusUpdate(booking._id, 'cancelled')}>
                          Reject
                        </button>
                      </>
                    )}
                    {booking.status === 'confirmed' && (
                      <>
                        <button className="btn btn-sm btn-outline-success me-2 px-3" title="Mark as completed early to return to Explore" onClick={() => handleStatusUpdate(booking._id, 'completed')}>
                          Mark Completed
                        </button>
                        <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleStatusUpdate(booking._id, 'cancelled')}>
                          Cancel
                        </button>
                      </>
                    )}
                    {booking.status === 'cancelled' && (
                      <span className="text-muted small fst-italic">No actions</span>
                    )}
                    {booking.status === 'completed' && (
                      <span className="text-muted small fst-italic">Trip Ended</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
