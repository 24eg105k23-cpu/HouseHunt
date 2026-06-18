import { useState, useEffect } from 'react';
import { getAllProperties, approveProperty, rejectProperty } from '../../services/adminService';

const PropertyApprovals = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProperties = async () => {
    try {
      const data = await getAllProperties();
      setProperties(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch properties.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveProperty(id);
      fetchProperties();
    } catch (err) {
      alert('Failed to approve property');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to reject this property?')) {
      try {
        await rejectProperty(id);
        fetchProperties();
      } catch (err) {
        alert('Failed to reject property');
      }
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved': return <span className="badge bg-success px-3 py-2 rounded-pill shadow-sm">Approved</span>;
      case 'pending': return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill shadow-sm">Pending</span>;
      case 'rejected': return <span className="badge bg-danger px-3 py-2 rounded-pill shadow-sm">Rejected</span>;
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
    <div>
      <h3 className="mb-4 text-secondary">Property Approvals</h3>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 bg-white">
              <thead className="bg-light">
                <tr>
                  <th className="px-4 py-3">Property</th>
                  <th className="py-3">Landlord</th>
                  <th className="py-3">Price</th>
                  <th className="py-3">Status</th>
                  <th className="text-end px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map(property => (
                  <tr key={property._id}>
                    <td className="px-4 py-3">
                      <div className="fw-bold text-dark">{property.title}</div>
                      <div className="small text-muted">{property.address?.city}, {property.address?.state}</div>
                    </td>
                    <td>
                      <div className="fw-bold">{property.landlord?.name}</div>
                      <div className="small text-muted">{property.landlord?.email}</div>
                    </td>
                    <td className="fw-bold text-primary">${property.price.toLocaleString()}/mo</td>
                    <td>{getStatusBadge(property.status)}</td>
                    <td className="text-end px-4">
                      {property.status === 'pending' && (
                        <>
                          <button className="btn btn-sm btn-success me-2 px-3 shadow-sm" onClick={() => handleApprove(property._id)}>
                            Approve
                          </button>
                          <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleReject(property._id)}>
                            Reject
                          </button>
                        </>
                      )}
                      {property.status === 'rejected' && (
                        <button className="btn btn-sm btn-outline-success px-3" onClick={() => handleApprove(property._id)}>
                          Re-Approve
                        </button>
                      )}
                      {property.status === 'approved' && (
                        <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleReject(property._id)}>
                          Revoke
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {properties.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">No properties found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyApprovals;
