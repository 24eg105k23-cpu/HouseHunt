import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-3 text-primary d-flex align-items-center" to="/">
            🏠 House<span className="text-white">Hunt</span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center fw-medium">
              <li className="nav-item">
                <Link className="nav-link px-3" to="/">Explore</Link>
              </li>
              
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <li className="nav-item">
                      <Link className="nav-link px-3 text-warning" to="/admin">Admin Portal</Link>
                    </li>
                  )}
                  
                  <li className="nav-item dropdown ms-lg-3">
                    <a className="nav-link dropdown-toggle bg-secondary bg-opacity-25 rounded-pill px-4 py-2 text-light" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      👋 Hi, {user.name.split(' ')[0]}
                    </a>
                    <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 position-absolute" style={{ right: 0, left: 'auto' }} aria-labelledby="navbarDropdown">
                      <li><Link className="dropdown-item py-2" to="/my-properties">🏠 My Listed Properties</Link></li>
                      <li><Link className="dropdown-item py-2" to="/manage-bookings">📅 Manage Received Bookings</Link></li>
                      <li><hr className="dropdown-divider" /></li>
                      <li><Link className="dropdown-item py-2" to="/my-bookings">✈️ My Trips & Bookings</Link></li>
                      <li><hr className="dropdown-divider" /></li>
                      <li><button className="dropdown-item py-2 text-danger" onClick={handleLogout}>🚪 Logout</button></li>
                    </ul>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item ms-lg-3">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                  <li className="nav-item ms-lg-2">
                    <Link className="btn btn-primary btn-sm px-4 py-2 rounded-pill fw-bold shadow-sm" to="/register">Sign Up</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1 bg-light">
        <Outlet />
      </main>

      <footer className="bg-dark text-light py-4 mt-auto">
        <div className="container text-center">
          <p className="mb-0 text-muted">&copy; {new Date().getFullYear()} HouseHunt. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
