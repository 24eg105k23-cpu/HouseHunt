import { useState, useEffect } from 'react';
import { getDashboardStats } from '../../services/adminService';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load dashboard statistics.');
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div>
      <h3 className="mb-4 text-secondary">Overview</h3>
      
      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-6 col-xxl-3">
          <div className="card shadow-sm border-0 bg-primary text-white h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase mb-2 opacity-75">Total Users</h6>
                  <h2 className="mb-0 display-5 fw-bold">{stats?.totalUsers || 0}</h2>
                </div>
                <div className="fs-1 opacity-50">👥</div>
              </div>
            </div>
            <div className="card-footer bg-primary border-0 py-3">
              <Link to="/admin/users" className="text-white text-decoration-none d-flex justify-content-between align-items-center">
                <span>View Details</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
        
        <div className="col-12 col-sm-6 col-xxl-3">
          <div className="card shadow-sm border-0 bg-info text-white h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase mb-2 opacity-75">Total Properties</h6>
                  <h2 className="mb-0 display-5 fw-bold">{stats?.totalProperties || 0}</h2>
                </div>
                <div className="fs-1 opacity-50">🏢</div>
              </div>
            </div>
            <div className="card-footer bg-info border-0 py-3">
              <Link to="/admin/approvals" className="text-white text-decoration-none d-flex justify-content-between align-items-center">
                <span>View Details</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xxl-3">
          <div className="card shadow-sm border-0 bg-warning text-dark h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase mb-2 opacity-75 fw-bold">Pending Approvals</h6>
                  <h2 className="mb-0 display-5 fw-bold">{stats?.pendingProperties || 0}</h2>
                </div>
                <div className="fs-1 opacity-50">⏳</div>
              </div>
            </div>
            <div className="card-footer bg-warning border-0 py-3">
              <Link to="/admin/approvals" className="text-dark fw-bold text-decoration-none d-flex justify-content-between align-items-center">
                <span>Action Required</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xxl-3">
          <div className="card shadow-sm border-0 bg-success text-white h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase mb-2 opacity-75">Approved Listings</h6>
                  <h2 className="mb-0 display-5 fw-bold">{stats?.approvedProperties || 0}</h2>
                </div>
                <div className="fs-1 opacity-50">✅</div>
              </div>
            </div>
            <div className="card-footer bg-success border-0 py-3">
              <Link to="/admin/approvals" className="text-white text-decoration-none d-flex justify-content-between align-items-center">
                <span>View Details</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Action Area */}
      <div className="card shadow-sm border-0 mt-5">
        <div className="card-header bg-white p-4 border-bottom">
          <h5 className="mb-0 fw-bold">Admin Quick Actions</h5>
        </div>
        <div className="card-body p-4">
          <p className="text-muted mb-4">Welcome to the HouseHunt Admin Portal. From here you can manage all users and approve or reject property listings before they go public.</p>
          <div className="d-flex gap-3 flex-wrap">
            <Link to="/admin/approvals" className="btn btn-primary px-4 py-2 shadow-sm">Moderate Properties</Link>
            <Link to="/admin/users" className="btn btn-outline-secondary px-4 py-2">Manage Users</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
