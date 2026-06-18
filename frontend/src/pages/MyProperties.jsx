import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyProperties, deleteProperty } from '../services/propertyService';

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMyProperties = async () => {
    try {
      const data = await getMyProperties();
      setProperties(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch your properties.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await deleteProperty(id);
        fetchMyProperties(); // Refresh list
      } catch (err) {
        alert('Failed to delete property');
      }
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved': return <span className="badge bg-success px-3 py-2 rounded-pill">Approved</span>;
      case 'pending': return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">Pending</span>;
      case 'rejected': return <span className="badge bg-danger px-3 py-2 rounded-pill">Rejected</span>;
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
      <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
        <h2 className="fw-bold mb-0">My Properties</h2>
        <Link to="/properties/create" className="btn btn-primary">
          + Add New Property
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {properties.length === 0 && !error ? (
        <div className="text-center mt-5 p-5 bg-white rounded shadow-sm border">
          <div className="fs-1 mb-3">🏠</div>
          <h4 className="fw-bold">You haven't listed any properties yet.</h4>
          <p className="text-muted mb-4">Start earning by listing your first property today!</p>
          <Link to="/properties/create" className="btn btn-primary btn-lg px-4">List a Property</Link>
        </div>
      ) : (
        <div className="table-responsive shadow-sm rounded border">
          <table className="table table-hover align-middle mb-0 bg-white">
            <thead className="table-light">
              <tr>
                <th className="py-3 px-4">Property Details</th>
                <th className="py-3">Price</th>
                <th className="py-3">Status</th>
                <th className="py-3">Date Added</th>
                <th className="text-end py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map(property => (
                <tr key={property._id}>
                  <td className="px-4">
                    <div className="fw-bold fs-6">{property.title}</div>
                    <div className="small text-muted">📍 {property.address?.city}, {property.address?.state}</div>
                  </td>
                  <td className="fw-bold text-primary">${property.price.toLocaleString()}/mo</td>
                  <td>{getStatusBadge(property.status)}</td>
                  <td className="text-muted">{new Date(property.createdAt).toLocaleDateString()}</td>
                  <td className="text-end px-4">
                    <div className="d-flex justify-content-end gap-2">
                      <Link to={`/properties/${property._id}`} className="btn btn-sm btn-outline-primary px-3">View</Link>
                      <Link to={`/properties/edit/${property._id}`} className="btn btn-sm btn-outline-secondary px-3">Edit</Link>
                      <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleDelete(property._id)}>Delete</button>
                    </div>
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

export default MyProperties;
