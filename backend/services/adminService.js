const Property = require('../models/Property');
const User = require('../models/User');
const Booking = require('../models/Booking');

exports.getDashboardStats = async () => {
  const totalUsers = await User.countDocuments();
  const totalProperties = await Property.countDocuments();
  const pendingProperties = await Property.countDocuments({ status: 'pending' });
  const approvedProperties = await Property.countDocuments({ status: 'approved' });

  return {
    totalUsers,
    totalProperties,
    pendingProperties,
    approvedProperties
  };
};

exports.getAllProperties = async () => {
  return await Property.find({}).populate('landlord', 'name email').sort('-createdAt');
};

exports.approveProperty = async (id) => {
  const property = await Property.findById(id);
  if (!property) {
    const error = new Error('Property not found');
    error.statusCode = 404;
    throw error;
  }
  property.status = 'approved';
  return await property.save();
};

exports.rejectProperty = async (id) => {
  const property = await Property.findById(id);
  if (!property) {
    const error = new Error('Property not found');
    error.statusCode = 404;
    throw error;
  }
  property.status = 'rejected';
  return await property.save();
};

exports.getAllUsers = async () => {
  return await User.find({}).select('-password').sort('-createdAt');
};

exports.deleteUser = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  const properties = await Property.find({ landlord: id });
  const propertyIds = properties.map(p => p._id);

  await Booking.deleteMany({ property: { $in: propertyIds } });

  await Property.deleteMany({ landlord: id });

  await Booking.deleteMany({ tenant: id });

  await user.deleteOne();
  
  return { message: 'User and all associated data removed' };
};
