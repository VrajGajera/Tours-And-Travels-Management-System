const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

// Import models
const User = require('../models/User');
const Flight = require('../models/Flight');
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Destination = require('../models/Destination');
const Place = require('../models/Place');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Flight.deleteMany({});
    await Hotel.deleteMany({});
    await Package.deleteMany({});
    await Destination.deleteMany({});
    await Place.deleteMany({});

    console.log('🗑️ Cleared existing data');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const users = [
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: hashedPassword,
        phone: '+1-555-0123',
        isAdmin: false,
        membershipTier: 'Gold',
        loyaltyPoints: 2450
      },
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@example.com',
        password: hashedPassword,
        phone: '+1-555-0124',
        isAdmin: true,
        membershipTier: 'Platinum',
        loyaltyPoints: 5000
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log(`👥 Created ${createdUsers.length} users`);

    // Create sample flights
    const flights = [
      {
        airline: 'Delta Airlines',
        flightNumber: 'DL123',
        from: 'New York',
        to: 'Los Angeles',
        departure: '2024-03-15T10:00:00Z',
        arrival: '2024-03-15T13:30:00Z',
        duration: '3h 30m',
        price: 299,
        seats: 150,
        available: true
      },
      {
        airline: 'United Airlines',
        flightNumber: 'UA456',
        from: 'Chicago',
        to: 'Miami',
        departure: '2024-03-16T14:00:00Z',
        arrival: '2024-03-16T17:15:00Z',
        duration: '3h 15m',
        price: 250,
        seats: 120,
        available: true
      }
    ];

    const createdFlights = await Flight.insertMany(flights);
    console.log(`✈️ Created ${createdFlights.length} flights`);

    // Create sample hotels
    const hotels = [
      {
        name: 'Grand Plaza Hotel',
        location: 'New York, NY',
        rating: 4.8,
        price: 299,
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'gym'],
        description: 'Luxury hotel in the heart of Manhattan',
        reviews: 1247,
        available: true
      },
      {
        name: 'Sydney Harbour Hotel',
        location: 'Sydney, Australia',
        rating: 4.8,
        price: 350,
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'gym', 'spa', 'shuttle'],
        description: 'Luxury hotel with stunning views of Sydney Harbour',
        reviews: 945,
        available: true
      }
    ];

    const createdHotels = await Hotel.insertMany(hotels);
    console.log(`🏨 Created ${createdHotels.length} hotels`);

    // Create sample packages
    const packages = [
      {
        name: 'Bali Paradise Package',
        destination: 'Bali, Indonesia',
        duration: '7 Days / 6 Nights',
        price: 1299,
        originalPrice: 1599,
        rating: 4.8,
        reviews: 245,
        description: 'Experience the perfect blend of culture, adventure, and relaxation',
        highlights: ['Hotel Accommodation', 'Airport Transfers', 'Daily Breakfast', 'Guided Tours', 'Spa Session']
      }
    ];

    const createdPackages = await Package.insertMany(packages);
    console.log(`📦 Created ${createdPackages.length} packages`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📋 Sample Data Created:');
    console.log(`- Users: ${createdUsers.length}`);
    console.log(`- Flights: ${createdFlights.length}`);
    console.log(`- Hotels: ${createdHotels.length}`);
    console.log(`- Packages: ${createdPackages.length}`);

    console.log('\n🔑 Test Accounts:');
    console.log('User: john@example.com / password123');
    console.log('Admin: admin@example.com / password123');

  } catch (error) {
    console.error('❌ Database seeding failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📴 Database connection closed');
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase; 