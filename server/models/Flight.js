const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  flightNumber: {
    type: String,
    required: [true, 'Flight number is required'],
    unique: true,
    trim: true
  },
  airline: {
    type: String,
    required: [true, 'Airline name is required'],
    trim: true
  },
  airlineCode: {
    type: String,
    required: [true, 'Airline code is required'],
    trim: true
  },
  departureAirport: {
    code: {
      type: String,
      required: [true, 'Departure airport code is required'],
      trim: true
    },
    name: {
      type: String,
      required: [true, 'Departure airport name is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'Departure city is required'],
      trim: true
    },
    country: {
      type: String,
      required: [true, 'Departure country is required'],
      trim: true
    }
  },
  arrivalAirport: {
    code: {
      type: String,
      required: [true, 'Arrival airport code is required'],
      trim: true
    },
    name: {
      type: String,
      required: [true, 'Arrival airport name is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'Arrival city is required'],
      trim: true
    },
    country: {
      type: String,
      required: [true, 'Arrival country is required'],
      trim: true
    }
  },
  departureTime: {
    type: Date,
    required: [true, 'Departure time is required']
  },
  arrivalTime: {
    type: Date,
    required: [true, 'Arrival time is required']
  },
  duration: {
    type: Number, // in minutes
    required: [true, 'Flight duration is required']
  },
  aircraft: {
    type: String,
    trim: true
  },
  seats: {
    economy: {
      total: {
        type: Number,
        required: [true, 'Total economy seats is required'],
        min: 0
      },
      available: {
        type: Number,
        required: [true, 'Available economy seats is required'],
        min: 0
      },
      price: {
        type: Number,
        required: [true, 'Economy price is required'],
        min: 0
      }
    },
    business: {
      total: {
        type: Number,
        required: [true, 'Total business seats is required'],
        min: 0
      },
      available: {
        type: Number,
        required: [true, 'Available business seats is required'],
        min: 0
      },
      price: {
        type: Number,
        required: [true, 'Business price is required'],
        min: 0
      }
    },
    firstClass: {
      total: {
        type: Number,
        required: [true, 'Total first class seats is required'],
        min: 0
      },
      available: {
        type: Number,
        required: [true, 'Available first class seats is required'],
        min: 0
      },
      price: {
        type: Number,
        required: [true, 'First class price is required'],
        min: 0
      }
    }
  },
  amenities: {
    wifi: {
      type: Boolean,
      default: false
    },
    entertainment: {
      type: Boolean,
      default: false
    },
    meals: {
      type: Boolean,
      default: false
    },
    powerOutlets: {
      type: Boolean,
      default: false
    },
    usbPorts: {
      type: Boolean,
      default: false
    }
  },
  baggage: {
    carryOn: {
      weight: Number,
      dimensions: String
    },
    checked: {
      weight: Number,
      dimensions: String
    }
  },
  status: {
    type: String,
    enum: ['Scheduled', 'Boarding', 'Departed', 'Arrived', 'Delayed', 'Cancelled'],
    default: 'Scheduled'
  },
  gate: {
    type: String,
    trim: true
  },
  terminal: {
    type: String,
    trim: true
  },
  isDirect: {
    type: Boolean,
    default: true
  },
  stops: [{
    airport: {
      code: String,
      name: String,
      city: String,
      country: String
    },
    duration: Number, // layover duration in minutes
    arrivalTime: Date,
    departureTime: Date
  }],
  cancellationPolicy: {
    type: String,
    trim: true
  },
  refundPolicy: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for search optimization
flightSchema.index({ 
  'departureAirport.city': 1, 
  'arrivalAirport.city': 1, 
  departureTime: 1 
});

flightSchema.index({ 
  airline: 1, 
  flightNumber: 1 
});

// Virtual for formatted duration
flightSchema.virtual('formattedDuration').get(function() {
  const hours = Math.floor(this.duration / 60);
  const minutes = this.duration % 60;
  return `${hours}h ${minutes}m`;
});

// Virtual for price range
flightSchema.virtual('priceRange').get(function() {
  const prices = [
    this.seats.economy.price,
    this.seats.business.price,
    this.seats.firstClass.price
  ].filter(price => price > 0);
  
  if (prices.length === 0) return 'N/A';
  if (prices.length === 1) return `$${prices[0]}`;
  
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? `$${min}` : `$${min} - $${max}`;
});

// Ensure virtual fields are serialized
flightSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Flight', flightSchema); 