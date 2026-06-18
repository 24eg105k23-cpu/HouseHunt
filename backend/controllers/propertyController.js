const propertyService = require('../services/propertyService');

exports.getProperties = async (req, res, next) => {
  try {
    const properties = await propertyService.getApprovedProperties();
    res.json(properties);
  } catch (error) {
    next(error);
  }
};

exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await propertyService.getPropertyById(req.params.id);
    
    // For MVP, public users can only view approved properties. 
    // In the future, we can add logic so owners can view their own pending properties.
    if (property.status === 'approved') {
      res.json(property);
    } else {
      res.status(404);
      throw new Error('Property not found or not approved');
    }
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};

exports.createProperty = async (req, res, next) => {
  try {
    const property = await propertyService.createProperty(req.body, req.user._id);
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

exports.updateProperty = async (req, res, next) => {
  try {
    const property = await propertyService.updateProperty(req.params.id, req.body, req.user._id, req.user.role);
    res.json(property);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};

exports.deleteProperty = async (req, res, next) => {
  try {
    const result = await propertyService.deleteProperty(req.params.id, req.user._id, req.user.role);
    res.json(result);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
};

exports.getMyProperties = async (req, res, next) => {
  try {
    const properties = await propertyService.getMyProperties(req.user._id);
    res.json(properties);
  } catch (error) {
    next(error);
  }
};
