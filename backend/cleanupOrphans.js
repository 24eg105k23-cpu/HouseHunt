const mongoose = require('mongoose');
const Property = require('./models/Property');
const User = require('./models/User');
require('dotenv').config();

const cleanup = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Get all valid user IDs
    const users = await User.find().select('_id');
    const userIds = users.map(u => u._id.toString());
    
    // Find properties where landlord is not in userIds
    const properties = await Property.find();
    let deletedCount = 0;
    
    for (const property of properties) {
      if (!userIds.includes(property.landlord.toString())) {
        await Property.findByIdAndDelete(property._id);
        deletedCount++;
      }
    }
    
    console.log(`Cleaned up ${deletedCount} orphaned properties.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

cleanup();
