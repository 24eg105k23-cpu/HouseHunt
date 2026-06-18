import { useState, useEffect } from 'react';
import { getAllUsers, deleteUser } from '../../services/adminService';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch users.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to completely delete this user? This cannot be undone.')) {
      try {
        await deleteUser(id);
        fetchUsers();
      } catch (err) {
        alert('Failed to delete user');
      }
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
      <h3 className="mb-4 text-secondary">Manage Users</h3>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 bg-white">
              <thead className="bg-light">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="py-3">Email</th>
                  <th className="py-3">Role</th>
                  <th className="py-3">Joined Date</th>
                  <th className="text-end px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td className="px-4 py-3 fw-bold text-dark">{user.name}</td>
                    <td className="text-muted">{user.email}</td>
                    <td>
                      {user.role === 'admin' ? (
                        <span className="badge bg-warning text-dark px-3 py-2 rounded-pill shadow-sm">Admin</span>
                      ) : (
                        <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">User</span>
                      )}
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="text-end px-4">
                      {user.role !== 'admin' ? (
                        <button className="btn btn-sm btn-outline-danger px-3" onClick={() => handleDelete(user._id)}>
                          Delete User
                        </button>
                      ) : (
                        <span className="text-muted small fst-italic">Cannot delete admin</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
