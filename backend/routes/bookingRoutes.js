const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getLandlordBookings,
  updateBookingStatus
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .post(createBooking);

router.route('/my-bookings')
  .get(getMyBookings);

router.route('/manage')
  .get(getLandlordBookings);

router.route('/:id/status')
  .patch(updateBookingStatus);

module.exports = router;
