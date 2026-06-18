const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const promote = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');
    
    const user = await User.findOne({ email: 'admin@gmail.com' });
    if (!user) {
      console.log('User not found with email: admin@gmail.com');
      process.exit(1);
    }
    
    user.role = 'admin';
    await user.save();
    
    console.log('Successfully promoted admin@gmail.com to admin!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

promote();
