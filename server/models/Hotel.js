const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Hotel name is required'],
    trim: true
  },
  chain: {
    type: String,
    trim: true
  },
  stars: {
    type: Number,
    required: [true, 'Hotel stars rating is required'],
    min: 1,
    max: 5
  },
  location: {
    address: {
      type: String,
      required: [true, 'Hotel address is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true
    },
    zipCode: {
      type: String,
      trim: true
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  contact: {
    phone: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    website: {
      type: String,
      trim: true
    }
  },
  description: {
    type: String,
    required: [true, 'Hotel description is required'],
    trim: true
  },
  amenities: {
    wifi: {
      type: Boolean,
      default: false
    },
    parking: {
      type: Boolean,
      default: false
    },
    pool: {
      type: Boolean,
      default: false
    },
    gym: {
      type: Boolean,
      default: false
    },
    spa: {
      type: Boolean,
      default: false
    },
    restaurant: {
      type: Boolean,
      default: false
    },
    bar: {
      type: Boolean,
      default: false
    },
    roomService: {
      type: Boolean,
      default: false
    },
    laundry: {
      type: Boolean,
      default: false
    },
    businessCenter: {
      type: Boolean,
      default: false
    },
    airportShuttle: {
      type: Boolean,
      default: false
    },
    petFriendly: {
      type: Boolean,
      default: false
    },
    accessible: {
      type: Boolean,
      default: false
    }
  },
  roomTypes: [{
    name: {
      type: String,
      required: [true, 'Room type name is required'],
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    capacity: {
      adults: {
        type: Number,
        required: [true, 'Adult capacity is required'],
        min: 1
      },
      children: {
        type: Number,
        default: 0,
        min: 0
      }
    },
    beds: [{
      type: {
        type: String,
        enum: ['Single', 'Double', 'Queen', 'King', 'Twin', 'Full'],
        required: [true, 'Bed type is required']
      },
      count: {
        type: Number,
        required: [true, 'Bed count is required'],
        min: 1
      }
    }],
    amenities: [{
      type: String,
      trim: true
    }],
    totalRooms: {
      type: Number,
      required: [true, 'Total rooms is required'],
      min: 1
    },
    availableRooms: {
      type: Number,
      required: [true, 'Available rooms is required'],
      min: 0
    },
    price: {
      base: {
        type: Number,
        required: [true, 'Base price is required'],
        min: 0
      },
      perNight: {
        type: Number,
        required: [true, 'Price per night is required'],
        min: 0
      },
      taxes: {
        type: Number,
        default: 0,
        min: 0
      },
      fees: {
        type: Number,
        default: 0,
        min: 0
      }
    },
    cancellationPolicy: {
      type: String,
      trim: true
    },
    images: [{
      type: String,
      trim: true
    }]
  }],
  policies: {
    checkIn: {
      time: {
        type: String,
        default: '3:00 PM'
      },
      minimumAge: {
        type: Number,
        default: 18
      }
    },
    checkOut: {
      time: {
        type: String,
        default: '11:00 AM'
      }
    },
    cancellation: {
      type: String,
      trim: true
    },
    smoking: {
      type: Boolean,
      default: false
    },
    pets: {
      type: Boolean,
      default: false
    }
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required']
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      trim: true
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  images: [{
    type: String,
    trim: true
  }],
  mainImage: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for search optimization
hotelSchema.index({ 
  'location.city': 1, 
  'location.country': 1,
  stars: -1,
  averageRating: -1
});

hotelSchema.index({ 
  name: 'text', 
  'location.city': 'text', 
  'location.country': 'text' 
});

// Virtual for total price calculation
hotelSchema.virtual('totalPrice').get(function() {
  if (!this.roomTypes || this.roomTypes.length === 0) return 0;
  
  const basePrice = this.roomTypes[0].price.base;
  const taxes = this.roomTypes[0].price.taxes;
  const fees = this.roomTypes[0].price.fees;
  
  return basePrice + taxes + fees;
});

// Virtual for price range
hotelSchema.virtual('priceRange').get(function() {
  if (!this.roomTypes || this.roomTypes.length === 0) return 'N/A';
  
  const prices = this.roomTypes.map(room => room.price.perNight);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  
  return min === max ? `$${min}` : `$${min} - $${max}`;
});

// Method to update average rating
hotelSchema.methods.updateAverageRating = function() {
  if (this.reviews.length === 0) {
    this.averageRating = 0;
    this.totalReviews = 0;
    return;
  }
  
  const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
  this.averageRating = totalRating / this.reviews.length;
  this.totalReviews = this.reviews.length;
};

// Ensure virtual fields are serialized
hotelSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Hotel', hotelSchema); 