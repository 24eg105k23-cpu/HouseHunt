import { Outlet, Link, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active bg-primary bg-opacity-10 text-primary fw-bold' : 'text-dark';
  };

  return (
    <div className="container-fluid min-vh-100 bg-light">
      <div className="row flex-nowrap">
        {/* Sidebar */}
        <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 bg-white shadow-sm border-end">
          <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-4 text-white min-vh-100">
            <Link to="/" className="d-flex align-items-center pb-4 mb-md-0 me-md-auto text-dark text-decoration-none border-bottom w-100">
              <span className="fs-4 fw-bold text-primary d-none d-sm-inline">🏠 HouseHunt</span>
              <span className="fs-4 fw-bold text-primary d-sm-none">🏠</span>
            </Link>
            
            <div className="w-100 mt-4 mb-3 text-muted small fw-bold text-uppercase d-none d-sm-block">Admin Menu</div>
            
            <ul className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start w-100" id="menu">
              <li className="nav-item w-100 mb-2">
                <Link to="/admin" className={`nav-link align-middle px-3 py-2 rounded ${isActive('/admin')}`}>
                  <span className="fs-5 d-sm-none">📊</span> <span className="ms-1 d-none d-sm-inline">Dashboard</span>
                </Link>
              </li>
              <li className="nav-item w-100 mb-2">
                <Link to="/admin/approvals" className={`nav-link align-middle px-3 py-2 rounded ${isActive('/admin/approvals')}`}>
                  <span className="fs-5 d-sm-none">🏢</span> <span className="ms-1 d-none d-sm-inline">Property Approvals</span>
                </Link>
              </li>
              <li className="nav-item w-100 mb-2">
                <Link to="/admin/users" className={`nav-link align-middle px-3 py-2 rounded ${isActive('/admin/users')}`}>
                  <span className="fs-5 d-sm-none">👥</span> <span className="ms-1 d-none d-sm-inline">Manage Users</span>
                </Link>
              </li>
            </ul>
            
            <hr className="w-100 text-dark" />
            <div className="pb-4 w-100">
              <Link to="/" className="btn btn-outline-secondary w-100 d-none d-sm-block">Back to Public Site</Link>
              <Link to="/" className="btn btn-outline-secondary btn-sm w-100 d-sm-none">&larr;</Link>
            </div>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="col py-4 px-4 overflow-auto" style={{ maxHeight: '100vh' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold m-0 text-dark">Admin Portal</h2>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
