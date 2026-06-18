const express = require('express');
const router = express.Router();
const { registerUser, authUser, getCurrentUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router.route('/me').get(protect, getCurrentUser);

module.exports = router;
