const mongoose = require('mongoose');
const User = require('./models/User');
const Flight = require('./models/Flight');
const Hotel = require('./models/Hotel');
const Package = require('./models/Package');
const Destination = require('./models/Destination');
const Place = require('./models/Place');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/travel_booking', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function clearAndSeed() {
  try {
    console.log('Clearing all existing data...');
    
    // Clear all collections
    await User.deleteMany({});
    await Flight.deleteMany({});
    await Hotel.deleteMany({});
    await Package.deleteMany({});
    await Destination.deleteMany({});
    await Place.deleteMany({});
    
    console.log('All data cleared successfully!');
    console.log('Now run: node server/seeds/sampleData.js');
    
    process.exit(0);
  } catch (error) {
    console.error('Error clearing data:', error);
    process.exit(1);
  }
}

clearAndSeed(); 