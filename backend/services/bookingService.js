const Booking = require('../models/Booking');
const Property = require('../models/Property');

exports.createBooking = async (bookingData, userId) => {
  const property = await Property.findById(bookingData.property);
  if (!property) {
    const error = new Error('Property not found');
    error.statusCode = 404;
    throw error;
  }

  if (property.landlord.toString() === userId.toString()) {
    const error = new Error('You cannot book your own property');
    error.statusCode = 400;
    throw error;
  }

  const checkIn = new Date(bookingData.startDate);
  const checkOut = new Date(bookingData.endDate);
  
  if (checkOut <= checkIn) {
    const error = new Error('Check-out date must be after check-in date');
    error.statusCode = 400;
    throw error;
  }

  const diffTime = Math.abs(checkOut - checkIn);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  const totalPrice = Math.round((property.price / 30) * diffDays);

  const booking = new Booking({
    property: property._id,
    tenant: userId,
    startDate: checkIn,
    endDate: checkOut,
    totalPrice: totalPrice,
    status: 'pending'
  });

  return await booking.save();
};

exports.getMyBookings = async (userId) => {
  return await Booking.find({ tenant: userId })
    .populate('property', 'title address images')
    .sort('-createdAt');
};

exports.getLandlordBookings = async (userId) => {
  const properties = await Property.find({ landlord: userId }).select('_id');
  const propertyIds = properties.map(p => p._id);

  return await Booking.find({ property: { $in: propertyIds } })
    .populate('property', 'title address images price')
    .populate('tenant', 'name email')
    .sort('-createdAt');
};

exports.updateBookingStatus = async (bookingId, status, userId, userRole) => {
  const booking = await Booking.findById(bookingId).populate('property');
  
  if (!booking) {
    const error = new Error('Booking not found');
    error.statusCode = 404;
    throw error;
  }

  const isTenant = booking.tenant.toString() === userId.toString();
  const isLandlord = booking.property.landlord.toString() === userId.toString();

  if (!isTenant && !isLandlord && userRole !== 'admin') {
    const error = new Error('Not authorized to update this booking');
    error.statusCode = 403;
    throw error;
  }

  if (isTenant && status !== 'cancelled') {
    const error = new Error('Tenants can only cancel their bookings');
    error.statusCode = 403;
    throw error;
  }

  booking.status = status;
  return await booking.save();
};
