const Property = require('../models/Property');
const Booking = require('../models/Booking');

exports.getApprovedProperties = async () => {
  const activeBookings = await Booking.find({
    status: 'confirmed',
    endDate: { $gt: new Date() }
  });
  
  const bookedPropertyIds = activeBookings.map(b => b.property);

  return await Property.find({ 
    status: 'approved',
    _id: { $nin: bookedPropertyIds }
  }).populate('landlord', 'name email').sort('-createdAt');
};

exports.getPropertyById = async (id) => {
  const property = await Property.findById(id).populate('landlord', 'name email');
  if (!property) {
    const error = new Error('Property not found');
    error.statusCode = 404;
    throw error;
  }
  return property;
};

exports.createProperty = async (propertyData, userId) => {
  const property = new Property({
    ...propertyData,
    landlord: userId,
    status: 'pending'
  });
  return await property.save();
};

exports.updateProperty = async (id, propertyData, userId, userRole) => {
  let property = await Property.findById(id);

  if (!property) {
    const error = new Error('Property not found');
    error.statusCode = 404;
    throw error;
  }

  if (property.landlord.toString() !== userId.toString() && userRole !== 'admin') {
    const error = new Error('User not authorized to update this property');
    error.statusCode = 403;
    throw error;
  }

  if (userRole !== 'admin' && propertyData.status) {
    delete propertyData.status;
  }

  property = await Property.findByIdAndUpdate(id, propertyData, {
    new: true,
    runValidators: true
  });

  return property;
};

exports.deleteProperty = async (id, userId, userRole) => {
  const property = await Property.findById(id);

  if (!property) {
    const error = new Error('Property not found');
    error.statusCode = 404;
    throw error;
  }

  if (property.landlord.toString() !== userId.toString() && userRole !== 'admin') {
    const error = new Error('User not authorized to delete this property');
    error.statusCode = 403;
    throw error;
  }

  await property.deleteOne();
  return { message: 'Property removed' };
};

exports.getMyProperties = async (userId) => {
  return await Property.find({ landlord: userId }).sort('-createdAt');
};
