const mongoose = require('mongoose');
const User = require('../models/User');
const Flight = require('../models/Flight');
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Destination = require('../models/Destination');
const Place = require('../models/Place');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/travel_booking');

const sampleUsers = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '+1234567890',
    isAdmin: true
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    password: 'password123',
    phone: '+1234567891'
  }
];

const sampleFlights = [
  {
    flightNumber: 'AA101',
    airline: 'American Airlines',
    airlineCode: 'AA',
    departureAirport: {
      code: 'JFK',
      name: 'John F. Kennedy International Airport',
      city: 'New York',
      country: 'USA'
    },
    arrivalAirport: {
      code: 'LAX',
      name: 'Los Angeles International Airport',
      city: 'Los Angeles',
      country: 'USA'
    },
    departureTime: new Date('2024-01-15T10:00:00Z'),
    arrivalTime: new Date('2024-01-15T13:30:00Z'),
    duration: 210,
    aircraft: 'Boeing 737',
    seats: {
      economy: {
        total: 150,
        available: 120,
        price: 299
      },
      business: {
        total: 20,
        available: 15,
        price: 899
      },
      firstClass: {
        total: 8,
        available: 6,
        price: 1499
      }
    },
    amenities: {
      wifi: true,
      entertainment: true,
      meals: true
    },
    status: 'Scheduled',
    gate: 'A12',
    terminal: 'Terminal 1'
  },
  {
    flightNumber: 'DL202',
    airline: 'Delta Airlines',
    airlineCode: 'DL',
    departureAirport: {
      code: 'ATL',
      name: 'Hartsfield-Jackson Atlanta International Airport',
      city: 'Atlanta',
      country: 'USA'
    },
    arrivalAirport: {
      code: 'ORD',
      name: 'O\'Hare International Airport',
      city: 'Chicago',
      country: 'USA'
    },
    departureTime: new Date('2024-01-15T14:00:00Z'),
    arrivalTime: new Date('2024-01-15T15:30:00Z'),
    duration: 90,
    aircraft: 'Airbus A320',
    seats: {
      economy: {
        total: 180,
        available: 150,
        price: 199
      },
      business: {
        total: 16,
        available: 12,
        price: 599
      },
      firstClass: {
        total: 4,
        available: 3,
        price: 999
      }
    },
    amenities: {
      wifi: true,
      entertainment: true,
      meals: false
    },
    status: 'Scheduled',
    gate: 'B8',
    terminal: 'Terminal 2'
  },
  {
    flightNumber: 'QF789',
    airline: 'Qantas Airways',
    airlineCode: 'QF',
    departureAirport: {
      code: 'SYD',
      name: 'Sydney Airport',
      city: 'Sydney',
      country: 'Australia'
    },
    arrivalAirport: {
      code: 'MEL',
      name: 'Melbourne Airport',
      city: 'Melbourne',
      country: 'Australia'
    },
    departureTime: new Date('2024-01-15T08:00:00Z'),
    arrivalTime: new Date('2024-01-15T09:30:00Z'),
    duration: 90,
    aircraft: 'Boeing 737',
    seats: {
      economy: {
        total: 160,
        available: 140,
        price: 180
      },
      business: {
        total: 12,
        available: 8,
        price: 450
      },
      firstClass: {
        total: 4,
        available: 2,
        price: 750
      }
    },
    amenities: {
      wifi: true,
      entertainment: true,
      meals: true
    },
    status: 'Scheduled',
    gate: 'C15',
    terminal: 'Terminal 1'
  },
  {
    flightNumber: 'BA456',
    airline: 'British Airways',
    airlineCode: 'BA',
    departureAirport: {
      code: 'LHR',
      name: 'London Heathrow Airport',
      city: 'London',
      country: 'UK'
    },
    arrivalAirport: {
      code: 'CDG',
      name: 'Charles de Gaulle Airport',
      city: 'Paris',
      country: 'France'
    },
    departureTime: new Date('2024-01-15T12:00:00Z'),
    arrivalTime: new Date('2024-01-15T15:00:00Z'),
    duration: 180,
    aircraft: 'Airbus A320',
    seats: {
      economy: {
        total: 170,
        available: 130,
        price: 220
      },
      business: {
        total: 20,
        available: 15,
        price: 650
      },
      firstClass: {
        total: 6,
        available: 4,
        price: 1200
      }
    },
    amenities: {
      wifi: true,
      entertainment: true,
      meals: true
    },
    status: 'Scheduled',
    gate: 'A8',
    terminal: 'Terminal 5'
  },
  {
    flightNumber: 'EK789',
    airline: 'Emirates',
    airlineCode: 'EK',
    departureAirport: {
      code: 'DXB',
      name: 'Dubai International Airport',
      city: 'Dubai',
      country: 'UAE'
    },
    arrivalAirport: {
      code: 'BOM',
      name: 'Chhatrapati Shivaji International Airport',
      city: 'Mumbai',
      country: 'India'
    },
    departureTime: new Date('2024-01-15T02:00:00Z'),
    arrivalTime: new Date('2024-01-15T06:30:00Z'),
    duration: 270,
    aircraft: 'Boeing 777',
    seats: {
      economy: {
        total: 300,
        available: 250,
        price: 350
      },
      business: {
        total: 42,
        available: 30,
        price: 1200
      },
      firstClass: {
        total: 8,
        available: 6,
        price: 2500
      }
    },
    amenities: {
      wifi: true,
      entertainment: true,
      meals: true
    },
    status: 'Scheduled',
    gate: 'B12',
    terminal: 'Terminal 3'
  }
];

const sampleHotels = [
  {
    name: 'Grand Hotel & Resort',
    chain: 'Grand Hotels',
    stars: 5,
    location: {
      address: '123 Luxury Avenue',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
      coordinates: {
        latitude: 40.7128,
        longitude: -74.0060
      }
    },
    contact: {
      phone: '+1-555-123-4567',
      email: 'info@grandhotel.com',
      website: 'https://grandhotel.com'
    },
    description: 'Luxury 5-star hotel in the heart of Manhattan',
    amenities: {
      wifi: true,
      parking: true,
      pool: true,
      gym: true,
      spa: true,
      restaurant: true,
      bar: true,
      roomService: true
    },
    roomTypes: [
      {
        name: 'Deluxe Room',
        description: 'Spacious room with city view',
        capacity: {
          adults: 2,
          children: 1
        },
        beds: [
          {
            type: 'King',
            count: 1
          }
        ],
        amenities: ['Free WiFi', 'Mini Bar', 'Room Service'],
        totalRooms: 50,
        availableRooms: 45,
        price: {
          base: 299,
          perNight: 299,
          taxes: 30,
          fees: 20
        }
      }
    ],
    policies: {
      checkIn: {
        time: '3:00 PM',
        minimumAge: 18
      },
      checkOut: {
        time: '11:00 AM'
      }
    },
    mainImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Sydney Harbour Hotel',
    chain: 'Luxury Collection',
    stars: 5,
    location: {
      address: '456 Circular Quay',
      city: 'Sydney',
      state: 'NSW',
      country: 'Australia',
      zipCode: '2000',
      coordinates: {
        latitude: -33.8688,
        longitude: 151.2093
      }
    },
    contact: {
      phone: '+61-2-9250-1234',
      email: 'info@sydneyharbourhotel.com.au',
      website: 'https://sydneyharbourhotel.com.au'
    },
    description: 'Breathtaking views of Sydney Harbour and Opera House',
    amenities: {
      wifi: true,
      parking: true,
      pool: true,
      gym: true,
      spa: true,
      restaurant: true,
      bar: true,
      roomService: true
    },
    roomTypes: [
      {
        name: 'Harbour View Suite',
        description: 'Luxury suite with panoramic harbour views',
        capacity: {
          adults: 2,
          children: 2
        },
        beds: [
          {
            type: 'King',
            count: 1
          },
          {
            type: 'Full',
            count: 1
          }
        ],
        amenities: ['Free WiFi', 'Mini Bar', 'Room Service', 'Balcony'],
        totalRooms: 30,
        availableRooms: 25,
        price: {
          base: 450,
          perNight: 450,
          taxes: 45,
          fees: 30
        }
      }
    ],
    policies: {
      checkIn: {
        time: '2:00 PM',
        minimumAge: 18
      },
      checkOut: {
        time: '11:00 AM'
      }
    },
    mainImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Paris Champs-Élysées Hotel',
    chain: 'Boutique Hotels',
    stars: 4,
    location: {
      address: '789 Avenue des Champs-Élysées',
      city: 'Paris',
      state: 'Île-de-France',
      country: 'France',
      zipCode: '75008',
      coordinates: {
        latitude: 48.8566,
        longitude: 2.3522
      }
    },
    contact: {
      phone: '+33-1-42-86-17-18',
      email: 'info@parischampshotel.fr',
      website: 'https://parischampshotel.fr'
    },
    description: 'Elegant boutique hotel in the heart of Paris',
    amenities: {
      wifi: true,
      parking: false,
      pool: false,
      gym: true,
      spa: false,
      restaurant: true,
      bar: true,
      roomService: true
    },
    roomTypes: [
      {
        name: 'Classic Room',
        description: 'Charming room with Parisian elegance',
        capacity: {
          adults: 2,
          children: 1
        },
        beds: [
          {
            type: 'Queen',
            count: 1
          }
        ],
        amenities: ['Free WiFi', 'Mini Bar', 'Room Service'],
        totalRooms: 40,
        availableRooms: 35,
        price: {
          base: 280,
          perNight: 280,
          taxes: 28,
          fees: 20
        }
      }
    ],
    policies: {
      checkIn: {
        time: '3:00 PM',
        minimumAge: 18
      },
      checkOut: {
        time: '11:00 AM'
      }
    },
    mainImage: 'https://images.unsplash.com/photo-1502602898534-47d3c0c8705b?w=800',
    isActive: true,
    featured: false
  },
  {
    name: 'Tokyo Sky Tower Hotel',
    chain: 'Modern Hotels',
    stars: 5,
    location: {
      address: '123 Shibuya Crossing',
      city: 'Tokyo',
      state: 'Tokyo',
      country: 'Japan',
      zipCode: '150-0002',
      coordinates: {
        latitude: 35.6762,
        longitude: 139.6503
      }
    },
    contact: {
      phone: '+81-3-1234-5678',
      email: 'info@tokyoskytower.jp',
      website: 'https://tokyoskytower.jp'
    },
    description: 'Ultra-modern hotel with stunning city views',
    amenities: {
      wifi: true,
      parking: true,
      pool: true,
      gym: true,
      spa: true,
      restaurant: true,
      bar: true,
      roomService: true
    },
    roomTypes: [
      {
        name: 'Sky View Room',
        description: 'Modern room with panoramic city views',
        capacity: {
          adults: 2,
          children: 1
        },
        beds: [
          {
            type: 'King',
            count: 1
          }
        ],
        amenities: ['Free WiFi', 'Mini Bar', 'Room Service', 'City View'],
        totalRooms: 60,
        availableRooms: 50,
        price: {
          base: 380,
          perNight: 380,
          taxes: 38,
          fees: 25
        }
      }
    ],
    policies: {
      checkIn: {
        time: '3:00 PM',
        minimumAge: 18
      },
      checkOut: {
        time: '11:00 AM'
      }
    },
    mainImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    isActive: true,
    featured: true
  }
];

const samplePackages = [
  {
    name: 'European Adventure',
    description: 'Explore the best of Europe in this comprehensive tour',
    type: 'Cultural',
    duration: {
      days: 14,
      nights: 13
    },
    destinations: [
      {
        name: 'Paris',
        country: 'France',
        description: 'City of Light',
        duration: 3
      },
      {
        name: 'Rome',
        country: 'Italy',
        description: 'Eternal City',
        duration: 3
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Paris',
        description: 'Welcome to the City of Light',
        activities: ['Airport pickup', 'Hotel check-in', 'Welcome dinner'],
        meals: {
          breakfast: false,
          lunch: false,
          dinner: true
        },
        accommodation: '4-star hotel in city center',
        transportation: 'Private transfer'
      }
    ],
    inclusions: [
      'Accommodation',
      'Daily breakfast',
      'Transportation',
      'Guided tours',
      'Airport transfers'
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal expenses'
    ],
    pricing: {
      basePrice: 2500,
      perPerson: 2500,
      taxes: 250,
      fees: 100
    },
    capacity: {
      min: 2,
      max: 20,
      current: 0
    },
    difficulty: 'Easy',
    mainImage: 'https://images.unsplash.com/photo-1502602898534-47d3c0c8705b?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Australian Outback Adventure',
    description: 'Experience the unique landscapes and wildlife of Australia',
    type: 'Adventure',
    duration: {
      days: 10,
      nights: 9
    },
    destinations: [
      {
        name: 'Sydney',
        country: 'Australia',
        description: 'Harbor city',
        duration: 3
      },
      {
        name: 'Uluru',
        country: 'Australia',
        description: 'Sacred rock formation',
        duration: 2
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Sydney',
        description: 'Welcome to Australia',
        activities: ['Airport pickup', 'Hotel check-in', 'Harbor cruise'],
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true
        },
        accommodation: '4-star hotel with harbor views',
        transportation: 'Private transfer'
      }
    ],
    inclusions: [
      'Accommodation',
      'Daily breakfast',
      'Transportation',
      'Guided tours',
      'Wildlife encounters'
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal expenses'
    ],
    pricing: {
      basePrice: 3200,
      perPerson: 3200,
      taxes: 320,
      fees: 150
    },
    capacity: {
      min: 2,
      max: 15,
      current: 0
    },
    difficulty: 'Medium',
    mainImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Japanese Cultural Immersion',
    description: 'Discover the traditions and modern culture of Japan',
    type: 'Cultural',
    duration: {
      days: 12,
      nights: 11
    },
    destinations: [
      {
        name: 'Tokyo',
        country: 'Japan',
        description: 'Modern metropolis',
        duration: 4
      },
      {
        name: 'Kyoto',
        country: 'Japan',
        description: 'Ancient capital',
        duration: 3
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Tokyo',
        description: 'Welcome to Japan',
        activities: ['Airport pickup', 'Hotel check-in', 'Shibuya crossing'],
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true
        },
        accommodation: '4-star hotel in Shibuya',
        transportation: 'Private transfer'
      }
    ],
    inclusions: [
      'Accommodation',
      'Daily breakfast',
      'Transportation',
      'Cultural activities',
      'Sushi making class'
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal expenses'
    ],
    pricing: {
      basePrice: 3800,
      perPerson: 3800,
      taxes: 380,
      fees: 200
    },
    capacity: {
      min: 2,
      max: 12,
      current: 0
    },
    difficulty: 'Easy',
    mainImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'New York City Explorer',
    description: 'Experience the energy and excitement of the Big Apple',
    type: 'Urban',
    duration: {
      days: 7,
      nights: 6
    },
    destinations: [
      {
        name: 'New York',
        country: 'USA',
        description: 'The city that never sleeps',
        duration: 7
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in New York',
        description: 'Welcome to the Big Apple',
        activities: ['Airport pickup', 'Hotel check-in', 'Times Square visit'],
        meals: {
          breakfast: false,
          lunch: true,
          dinner: true
        },
        accommodation: '4-star hotel in Manhattan',
        transportation: 'Private transfer'
      }
    ],
    inclusions: [
      'Accommodation',
      'Daily breakfast',
      'Transportation',
      'Broadway show ticket',
      'City tours'
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal expenses'
    ],
    pricing: {
      basePrice: 1800,
      perPerson: 1800,
      taxes: 180,
      fees: 100
    },
    capacity: {
      min: 2,
      max: 25,
      current: 0
    },
    difficulty: 'Easy',
    mainImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    isActive: true,
    featured: false
  }
];

const sampleDestinations = [
  {
    name: 'Paris',
    country: 'France',
    region: 'Île-de-France',
    description: 'The City of Light, known for its art, fashion, gastronomy and culture',
    shortDescription: 'Romantic capital of France',
    location: {
      coordinates: {
        latitude: 48.8566,
        longitude: 2.3522
      },
      timezone: 'Europe/Paris'
    },
    climate: {
      type: 'Temperate',
      averageTemperature: {
        summer: 20,
        winter: 5,
        spring: 12,
        fall: 15
      },
      rainfall: 'Moderate'
    },
    bestTimeToVisit: {
      months: ['April', 'May', 'June', 'September', 'October'],
      reason: 'Pleasant weather and fewer crowds'
    },
    attractions: [
      {
        name: 'Eiffel Tower',
        description: 'Iconic iron lattice tower',
        type: 'Landmark',
        rating: 4.8,
        price: 26
      },
      {
        name: 'Louvre Museum',
        description: 'World\'s largest art museum',
        type: 'Museum',
        rating: 4.7,
        price: 17
      },
      {
        name: 'Notre-Dame Cathedral',
        description: 'Medieval Catholic cathedral',
        type: 'Religious',
        rating: 4.6,
        price: 0
      }
    ],
    activities: [
      {
        name: 'Seine River Cruise',
        description: 'Scenic boat tour of Paris',
        type: 'Cultural',
        difficulty: 'Easy',
        duration: '1 hour',
        price: 15
      },
      {
        name: 'Walking Tour',
        description: 'Explore historic neighborhoods',
        type: 'Cultural',
        difficulty: 'Easy',
        duration: '3 hours',
        price: 25
      }
    ],
    culture: {
      language: ['French'],
      currency: 'EUR',
      religion: ['Christianity', 'Islam'],
      cuisine: ['French Cuisine', 'Pastries', 'Wine']
    },
    mainImage: 'https://images.unsplash.com/photo-1502602898534-47d3c0c8705b?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Sydney',
    country: 'Australia',
    region: 'New South Wales',
    description: 'Australia\'s largest city, known for its stunning harbor and iconic landmarks',
    shortDescription: 'Harbor city with iconic Opera House',
    location: {
      coordinates: {
        latitude: -33.8688,
        longitude: 151.2093
      },
      timezone: 'Australia/Sydney'
    },
    climate: {
      type: 'Temperate',
      averageTemperature: {
        summer: 26,
        winter: 12,
        spring: 18,
        fall: 20
      },
      rainfall: 'Moderate'
    },
    bestTimeToVisit: {
      months: ['September', 'October', 'November', 'March', 'April', 'May'],
      reason: 'Mild weather and outdoor activities'
    },
    attractions: [
      {
        name: 'Sydney Opera House',
        description: 'Iconic performing arts center',
        type: 'Landmark',
        rating: 4.9,
        price: 37
      },
      {
        name: 'Sydney Harbour Bridge',
        description: 'Steel arch bridge across Sydney Harbour',
        type: 'Landmark',
        rating: 4.7,
        price: 0
      },
      {
        name: 'Bondi Beach',
        description: 'Famous surf beach',
        type: 'Beach',
        rating: 4.6,
        price: 0
      }
    ],
    activities: [
      {
        name: 'Harbor Cruise',
        description: 'Scenic cruise around Sydney Harbour',
        type: 'Sightseeing',
        difficulty: 'Easy',
        duration: '2 hours',
        price: 45
      },
      {
        name: 'Bondi to Coogee Walk',
        description: 'Coastal walking trail',
        type: 'Outdoor',
        difficulty: 'Easy',
        duration: '2 hours',
        price: 0
      }
    ],
    culture: {
      language: ['English'],
      currency: 'AUD',
      religion: ['Christianity', 'Buddhism', 'Islam'],
      cuisine: ['Australian', 'Seafood', 'BBQ']
    },
    mainImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    region: 'Kanto',
    description: 'Japan\'s bustling capital, a blend of ultramodern and traditional',
    shortDescription: 'Ultra-modern metropolis with ancient traditions',
    location: {
      coordinates: {
        latitude: 35.6762,
        longitude: 139.6503
      },
      timezone: 'Asia/Tokyo'
    },
    climate: {
      type: 'Temperate',
      averageTemperature: {
        summer: 25,
        winter: 5,
        spring: 15,
        fall: 18
      },
      rainfall: 'High'
    },
    bestTimeToVisit: {
      months: ['March', 'April', 'May', 'October', 'November'],
      reason: 'Cherry blossom season and pleasant weather'
    },
    attractions: [
      {
        name: 'Senso-ji Temple',
        description: 'Ancient Buddhist temple',
        type: 'Religious',
        rating: 4.8,
        price: 0
      },
      {
        name: 'Tokyo Skytree',
        description: 'Broadcasting tower and observation deck',
        type: 'Landmark',
        rating: 4.7,
        price: 25
      },
      {
        name: 'Shibuya Crossing',
        description: 'World\'s busiest pedestrian crossing',
        type: 'Landmark',
        rating: 4.5,
        price: 0
      }
    ],
    activities: [
      {
        name: 'Sushi Making Class',
        description: 'Learn to make authentic sushi',
        type: 'Cultural',
        difficulty: 'Easy',
        duration: '2 hours',
        price: 60
      },
      {
        name: 'Mount Fuji Day Trip',
        description: 'Visit Japan\'s iconic mountain',
        type: 'Outdoor',
        difficulty: 'Medium',
        duration: '8 hours',
        price: 120
      }
    ],
    culture: {
      language: ['Japanese'],
      currency: 'JPY',
      religion: ['Shinto', 'Buddhism'],
      cuisine: ['Japanese', 'Sushi', 'Ramen', 'Tempura']
    },
    mainImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'New York',
    country: 'USA',
    region: 'New York',
    description: 'The Big Apple, a global center for finance, culture, and entertainment',
    shortDescription: 'The city that never sleeps',
    location: {
      coordinates: {
        latitude: 40.7128,
        longitude: -74.0060
      },
      timezone: 'America/New_York'
    },
    climate: {
      type: 'Temperate',
      averageTemperature: {
        summer: 24,
        winter: 2,
        spring: 12,
        fall: 15
      },
      rainfall: 'Moderate'
    },
    bestTimeToVisit: {
      months: ['April', 'May', 'June', 'September', 'October'],
      reason: 'Pleasant weather and outdoor activities'
    },
    attractions: [
      {
        name: 'Statue of Liberty',
        description: 'Iconic symbol of freedom',
        type: 'Landmark',
        rating: 4.8,
        price: 24
      },
      {
        name: 'Central Park',
        description: 'Urban oasis in Manhattan',
        type: 'Park',
        rating: 4.7,
        price: 0
      },
      {
        name: 'Times Square',
        description: 'Famous commercial intersection',
        type: 'Landmark',
        rating: 4.5,
        price: 0
      }
    ],
    activities: [
      {
        name: 'Broadway Show',
        description: 'World-class theater performance',
        type: 'Entertainment',
        difficulty: 'Easy',
        duration: '2.5 hours',
        price: 150
      },
      {
        name: 'Empire State Building',
        description: 'Iconic skyscraper observation deck',
        type: 'Sightseeing',
        difficulty: 'Easy',
        duration: '1 hour',
        price: 44
      }
    ],
    culture: {
      language: ['English'],
      currency: 'USD',
      religion: ['Christianity', 'Judaism', 'Islam'],
      cuisine: ['American', 'Pizza', 'Hot Dogs', 'Deli']
    },
    mainImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    isActive: true,
    featured: true
  }
];

const samplePlaces = [
  {
    name: 'Le Petit Bistro',
    type: 'Restaurant',
    category: 'Food & Drink',
    description: 'Authentic French bistro serving traditional cuisine',
    shortDescription: 'Cozy French bistro',
    location: {
      address: '456 Rue de la Paix',
      city: 'Paris',
      country: 'France',
      coordinates: {
        latitude: 48.8566,
        longitude: 2.3522
      }
    },
    contact: {
      phone: '+33 1 42 86 17 18',
      email: 'info@lepetitbistro.fr',
      website: 'https://lepetitbistro.fr'
    },
    hours: {
      monday: { open: '11:00', close: '23:00', closed: false },
      tuesday: { open: '11:00', close: '23:00', closed: false },
      wednesday: { open: '11:00', close: '23:00', closed: false },
      thursday: { open: '11:00', close: '23:00', closed: false },
      friday: { open: '11:00', close: '00:00', closed: false },
      saturday: { open: '11:00', close: '00:00', closed: false },
      sunday: { open: '12:00', close: '22:00', closed: false }
    },
    pricing: {
      range: '$$',
      averageCost: 45,
      entryFee: 0
    },
    cuisine: ['French', 'European'],
    specialties: [
      {
        name: 'Coq au Vin',
        description: 'Traditional French chicken stew',
        price: 28
      }
    ],
    amenities: ['Outdoor Seating', 'Reservations', 'Takeout'],
    features: {
      wifi: true,
      parking: false,
      outdoorSeating: true,
      reservations: true,
      familyFriendly: true
    },
    mainImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Sydney Fish Market',
    type: 'Market',
    category: 'Shopping',
    description: 'World\'s largest fish market with fresh seafood and dining options',
    shortDescription: 'Fresh seafood market',
    location: {
      address: '123 Bank Street',
      city: 'Sydney',
      country: 'Australia',
      coordinates: {
        latitude: -33.8688,
        longitude: 151.2093
      }
    },
    contact: {
      phone: '+61 2 9004 1100',
      email: 'info@sydneyfishmarket.com.au',
      website: 'https://sydneyfishmarket.com.au'
    },
    hours: {
      monday: { open: '07:00', close: '16:00', closed: false },
      tuesday: { open: '07:00', close: '16:00', closed: false },
      wednesday: { open: '07:00', close: '16:00', closed: false },
      thursday: { open: '07:00', close: '16:00', closed: false },
      friday: { open: '07:00', close: '16:00', closed: false },
      saturday: { open: '07:00', close: '16:00', closed: false },
      sunday: { open: '08:00', close: '16:00', closed: false }
    },
    pricing: {
      range: '$$',
      averageCost: 35,
      entryFee: 0
    },
    cuisine: ['Seafood', 'Australian'],
    specialties: [
      {
        name: 'Fresh Oysters',
        description: 'Sydney rock oysters',
        price: 24
      }
    ],
    amenities: ['Fresh Seafood', 'Restaurants', 'Cooking Classes'],
    features: {
      wifi: true,
      parking: true,
      outdoorSeating: true,
      reservations: false,
      familyFriendly: true
    },
    mainImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Tsukiji Outer Market',
    type: 'Market',
    category: 'Shopping',
    description: 'Famous fish market and food district in Tokyo',
    shortDescription: 'Historic fish market',
    location: {
      address: '4-16-2 Tsukiji',
      city: 'Tokyo',
      country: 'Japan',
      coordinates: {
        latitude: 35.6762,
        longitude: 139.6503
      }
    },
    contact: {
      phone: '+81 3 3542-1111',
      email: 'info@tsukiji.or.jp',
      website: 'https://tsukiji.or.jp'
    },
    hours: {
      monday: { open: '05:00', close: '14:00', closed: false },
      tuesday: { open: '05:00', close: '14:00', closed: false },
      wednesday: { open: '05:00', close: '14:00', closed: false },
      thursday: { open: '05:00', close: '14:00', closed: false },
      friday: { open: '05:00', close: '14:00', closed: false },
      saturday: { open: '05:00', close: '14:00', closed: false },
      sunday: { open: '05:00', close: '14:00', closed: false }
    },
    pricing: {
      range: '$$',
      averageCost: 25,
      entryFee: 0
    },
    cuisine: ['Japanese', 'Seafood', 'Sushi'],
    specialties: [
      {
        name: 'Fresh Sushi',
        description: 'World-famous fresh sushi',
        price: 30
      }
    ],
    amenities: ['Fresh Fish', 'Sushi Restaurants', 'Kitchen Tools'],
    features: {
      wifi: false,
      parking: false,
      outdoorSeating: false,
      reservations: false,
      familyFriendly: true
    },
    mainImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
    isActive: true,
    featured: true
  },
  {
    name: 'Central Park Boathouse',
    type: 'Restaurant',
    category: 'Food & Drink',
    description: 'Iconic restaurant and event venue in Central Park',
    shortDescription: 'Lakeside dining in Central Park',
    location: {
      address: 'East 72nd Street and Park Drive North',
      city: 'New York',
      country: 'USA',
      coordinates: {
        latitude: 40.7128,
        longitude: -74.0060
      }
    },
    contact: {
      phone: '+1 212-517-2233',
      email: 'info@centralparkboathouse.com',
      website: 'https://centralparkboathouse.com'
    },
    hours: {
      monday: { open: '12:00', close: '22:00', closed: false },
      tuesday: { open: '12:00', close: '22:00', closed: false },
      wednesday: { open: '12:00', close: '22:00', closed: false },
      thursday: { open: '12:00', close: '22:00', closed: false },
      friday: { open: '12:00', close: '23:00', closed: false },
      saturday: { open: '12:00', close: '23:00', closed: false },
      sunday: { open: '12:00', close: '22:00', closed: false }
    },
    pricing: {
      range: '$$$',
      averageCost: 65,
      entryFee: 0
    },
    cuisine: ['American', 'Seafood'],
    specialties: [
      {
        name: 'Lobster Roll',
        description: 'Fresh Maine lobster roll',
        price: 32
      }
    ],
    amenities: ['Lakeside Dining', 'Boat Rentals', 'Private Events'],
    features: {
      wifi: true,
      parking: false,
      outdoorSeating: true,
      reservations: true,
      familyFriendly: true
    },
    mainImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    isActive: true,
    featured: false
  }
];

async function seedData() {
  try {
    console.log('Starting data seeding...');

    // Force clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Flight.deleteMany({});
    await Hotel.deleteMany({});
    await Package.deleteMany({});
    await Destination.deleteMany({});
    await Place.deleteMany({});

    console.log('Cleared existing data');

    // Seed users
    console.log('Seeding users...');
    const users = await User.insertMany(sampleUsers);
    console.log(`Created ${users.length} users`);

    // Seed flights
    console.log('Seeding flights...');
    const flights = await Flight.insertMany(sampleFlights);
    console.log(`Created ${flights.length} flights`);

    // Seed hotels - simplified version
    console.log('Seeding hotels...');
    const simpleHotels = [
      {
        name: 'Grand Hotel & Resort',
        chain: 'Grand Hotels',
        stars: 5,
        location: {
          address: '123 Luxury Avenue',
          city: 'New York',
          state: 'NY',
          country: 'USA',
          zipCode: '10001',
          coordinates: {
            latitude: 40.7128,
            longitude: -74.0060
          }
        },
        contact: {
          phone: '+1-555-123-4567',
          email: 'info@grandhotel.com',
          website: 'https://grandhotel.com'
        },
        description: 'Luxury 5-star hotel in the heart of Manhattan',
        amenities: {
          wifi: true,
          parking: true,
          pool: true,
          gym: true,
          spa: true,
          restaurant: true,
          bar: true,
          roomService: true
        },
        roomTypes: [
          {
            name: 'Deluxe Room',
            description: 'Spacious room with city view',
            capacity: {
              adults: 2,
              children: 1
            },
            beds: [
              {
                type: 'King',
                count: 1
              }
            ],
            amenities: ['Free WiFi', 'Mini Bar', 'Room Service'],
            totalRooms: 50,
            availableRooms: 45,
            price: {
              base: 299,
              perNight: 299,
              taxes: 30,
              fees: 20
            }
          }
        ],
        policies: {
          checkIn: {
            time: '3:00 PM',
            minimumAge: 18
          },
          checkOut: {
            time: '11:00 AM'
          }
        },
        mainImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        isActive: true,
        featured: true
      },
      {
        name: 'Sydney Harbour Hotel',
        chain: 'Luxury Collection',
        stars: 5,
        location: {
          address: '456 Circular Quay',
          city: 'Sydney',
          state: 'NSW',
          country: 'Australia',
          zipCode: '2000',
          coordinates: {
            latitude: -33.8688,
            longitude: 151.2093
          }
        },
        contact: {
          phone: '+61-2-9250-1234',
          email: 'info@sydneyharbourhotel.com.au',
          website: 'https://sydneyharbourhotel.com.au'
        },
        description: 'Breathtaking views of Sydney Harbour and Opera House',
        amenities: {
          wifi: true,
          parking: true,
          pool: true,
          gym: true,
          spa: true,
          restaurant: true,
          bar: true,
          roomService: true
        },
        roomTypes: [
          {
            name: 'Harbour View Suite',
            description: 'Luxury suite with panoramic harbour views',
            capacity: {
              adults: 2,
              children: 2
            },
            beds: [
              {
                type: 'King',
                count: 1
              }
            ],
            amenities: ['Free WiFi', 'Mini Bar', 'Room Service', 'Balcony'],
            totalRooms: 30,
            availableRooms: 25,
            price: {
              base: 450,
              perNight: 450,
              taxes: 45,
              fees: 30
            }
          }
        ],
        policies: {
          checkIn: {
            time: '2:00 PM',
            minimumAge: 18
          },
          checkOut: {
            time: '11:00 AM'
          }
        },
        mainImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
        isActive: true,
        featured: true
      }
    ];
    
    const hotels = await Hotel.insertMany(simpleHotels);
    console.log(`Created ${hotels.length} hotels`);

    // Seed packages - simplified version
    console.log('Seeding packages...');
    const simplePackages = [
      {
        name: 'European Adventure',
        description: 'Explore the best of Europe in this comprehensive tour',
        type: 'Cultural',
        duration: {
          days: 14,
          nights: 13
        },
        destinations: [
          {
            name: 'Paris',
            country: 'France',
            description: 'City of Light',
            duration: 3
          }
        ],
        itinerary: [
          {
            day: 1,
            title: 'Arrival in Paris',
            description: 'Welcome to the City of Light',
            activities: ['Airport pickup', 'Hotel check-in', 'Welcome dinner'],
            meals: {
              breakfast: false,
              lunch: false,
              dinner: true
            },
            accommodation: '4-star hotel in city center',
            transportation: 'Private transfer'
          }
        ],
        inclusions: [
          'Accommodation',
          'Daily breakfast',
          'Transportation',
          'Guided tours',
          'Airport transfers'
        ],
        exclusions: [
          'International flights',
          'Travel insurance',
          'Personal expenses'
        ],
        pricing: {
          basePrice: 2500,
          perPerson: 2500,
          taxes: 250,
          fees: 100
        },
        capacity: {
          min: 2,
          max: 20,
          current: 0
        },
        difficulty: 'Easy',
        mainImage: 'https://images.unsplash.com/photo-1502602898534-47d3c0c8705b?w=800',
        isActive: true,
        featured: true
      }
    ];
    const packages = await Package.insertMany(simplePackages);
    console.log(`Created ${packages.length} packages`);

    // Seed destinations - simplified version
    console.log('Seeding destinations...');
    const simpleDestinations = [
      {
        name: 'Paris',
        country: 'France',
        region: 'Île-de-France',
        description: 'The City of Light, known for its art, fashion, gastronomy and culture',
        shortDescription: 'Romantic capital of France',
        location: {
          coordinates: {
            latitude: 48.8566,
            longitude: 2.3522
          },
          timezone: 'Europe/Paris'
        },
        climate: {
          type: 'Temperate',
          averageTemperature: {
            summer: 20,
            winter: 5,
            spring: 12,
            fall: 15
          },
          rainfall: 'Moderate'
        },
        bestTimeToVisit: {
          months: ['April', 'May', 'June', 'September', 'October'],
          reason: 'Pleasant weather and fewer crowds'
        },
        attractions: [
          {
            name: 'Eiffel Tower',
            description: 'Iconic iron lattice tower',
            type: 'Landmark',
            rating: 4.8,
            price: 26
          }
        ],
        activities: [
          {
            name: 'Seine River Cruise',
            description: 'Scenic boat tour of Paris',
            type: 'Cultural',
            difficulty: 'Easy',
            duration: '1 hour',
            price: 15
          }
        ],
        culture: {
          language: ['French'],
          currency: 'EUR',
          religion: ['Christianity', 'Islam'],
          cuisine: ['French Cuisine', 'Pastries', 'Wine']
        },
        mainImage: 'https://images.unsplash.com/photo-1502602898534-47d3c0c8705b?w=800',
        isActive: true,
        featured: true
      }
    ];
    const destinations = await Destination.insertMany(simpleDestinations);
    console.log(`Created ${destinations.length} destinations`);

    // Seed places - simplified version
    console.log('Seeding places...');
    const simplePlaces = [
      {
        name: 'Le Petit Bistro',
        type: 'Restaurant',
        category: 'Food & Drink',
        description: 'Authentic French bistro serving traditional cuisine',
        shortDescription: 'Cozy French bistro',
        location: {
          address: '456 Rue de la Paix',
          city: 'Paris',
          country: 'France',
          coordinates: {
            latitude: 48.8566,
            longitude: 2.3522
          }
        },
        contact: {
          phone: '+33 1 42 86 17 18',
          email: 'info@lepetitbistro.fr',
          website: 'https://lepetitbistro.fr'
        },
        hours: {
          monday: { open: '11:00', close: '23:00', closed: false },
          tuesday: { open: '11:00', close: '23:00', closed: false },
          wednesday: { open: '11:00', close: '23:00', closed: false },
          thursday: { open: '11:00', close: '23:00', closed: false },
          friday: { open: '11:00', close: '00:00', closed: false },
          saturday: { open: '11:00', close: '00:00', closed: false },
          sunday: { open: '12:00', close: '22:00', closed: false }
        },
        pricing: {
          range: '$$',
          averageCost: 45,
          entryFee: 0
        },
        cuisine: ['French', 'European'],
        specialties: [
          {
            name: 'Coq au Vin',
            description: 'Traditional French chicken stew',
            price: 28
          }
        ],
        amenities: ['Outdoor Seating', 'Reservations', 'Takeout'],
        features: {
          wifi: true,
          parking: false,
          outdoorSeating: true,
          reservations: true,
          familyFriendly: true
        },
        mainImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
        isActive: true,
        featured: true
      }
    ];
    const places = await Place.insertMany(simplePlaces);
    console.log(`Created ${places.length} places`);

    console.log('Data seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData(); 