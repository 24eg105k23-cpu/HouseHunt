const authService = require('../services/authService');

// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
exports.registerUser = async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400);
      return next(new Error(Object.values(error.errors).map(val => val.message).join(', ')));
    }
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/v1/auth/login
// @access  Public
exports.authUser = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    res.json(result);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
exports.getCurrentUser = async (req, res, next) => {
  try {
    const user = await authService.getUserById(req.user._id);
    res.json(user);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};
