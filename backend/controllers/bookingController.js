const bookingService = require('../services/bookingService');

exports.createBooking = async (req, res, next) => {
  try {
    const booking = await bookingService.createBooking(req.body, req.user._id);
    res.status(201).json(booking);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};

exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await bookingService.getMyBookings(req.user._id);
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

exports.getLandlordBookings = async (req, res, next) => {
  try {
    const bookings = await bookingService.getLandlordBookings(req.user._id);
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

exports.updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await bookingService.updateBookingStatus(req.params.id, req.body.status, req.user._id, req.user.role);
    res.json(booking);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};
