import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute';

import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import PropertyDetails from '../pages/PropertyDetails';
import CreateProperty from '../pages/CreateProperty';
import EditProperty from '../pages/EditProperty';
import MyProperties from '../pages/MyProperties';
import MyBookings from '../pages/Bookings/MyBookings';
import ManageBookings from '../pages/Bookings/ManageBookings';

import Dashboard from '../pages/Admin/Dashboard';
import PropertyApprovals from '../pages/Admin/PropertyApprovals';
import ManageUsers from '../pages/Admin/ManageUsers';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="properties/:id" element={<PropertyDetails />} />

        <Route element={<ProtectedRoute />}>
          <Route path="properties/create" element={<CreateProperty />} />
          <Route path="properties/edit/:id" element={<EditProperty />} />
          <Route path="my-properties" element={<MyProperties />} />
          <Route path="my-bookings" element={<MyBookings />} />
          <Route path="manage-bookings" element={<ManageBookings />} />
        </Route>
      </Route>

      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="approvals" element={<PropertyApprovals />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
