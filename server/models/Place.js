const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Place name is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['Restaurant', 'Cafe', 'Bar', 'Museum', 'Park', 'Shopping', 'Entertainment', 'Landmark', 'Religious', 'Natural'],
    required: [true, 'Place type is required']
  },
  category: {
    type: String,
    enum: ['Food & Drink', 'Culture', 'Nature', 'Entertainment', 'Shopping', 'Historical', 'Religious', 'Adventure'],
    required: [true, 'Place category is required']
  },
  description: {
    type: String,
    required: [true, 'Place description is required'],
    trim: true
  },
  shortDescription: {
    type: String,
    trim: true
  },
  location: {
    address: {
      type: String,
      required: [true, 'Address is required'],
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
      latitude: {
        type: Number,
        required: [true, 'Latitude is required']
      },
      longitude: {
        type: Number,
        required: [true, 'Longitude is required']
      }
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
  hours: {
    monday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    },
    tuesday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    },
    wednesday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    },
    thursday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    },
    friday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    },
    saturday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    },
    sunday: {
      open: String,
      close: String,
      closed: {
        type: Boolean,
        default: false
      }
    }
  },
  pricing: {
    range: {
      type: String,
      enum: ['$', '$$', '$$$', '$$$$'],
      trim: true
    },
    averageCost: {
      type: Number,
      min: 0
    },
    entryFee: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  cuisine: [{
    type: String,
    trim: true
  }],
  specialties: [{
    name: {
      type: String,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      min: 0
    }
  }],
  amenities: [{
    type: String,
    trim: true
  }],
  features: {
    wifi: {
      type: Boolean,
      default: false
    },
    parking: {
      type: Boolean,
      default: false
    },
    accessible: {
      type: Boolean,
      default: false
    },
    outdoorSeating: {
      type: Boolean,
      default: false
    },
    reservations: {
      type: Boolean,
      default: false
    },
    delivery: {
      type: Boolean,
      default: false
    },
    takeout: {
      type: Boolean,
      default: false
    },
    liveMusic: {
      type: Boolean,
      default: false
    },
    familyFriendly: {
      type: Boolean,
      default: false
    },
    petFriendly: {
      type: Boolean,
      default: false
    }
  },
  capacity: {
    indoor: {
      type: Number,
      min: 0
    },
    outdoor: {
      type: Number,
      min: 0
    },
    total: {
      type: Number,
      min: 0
    }
  },
  events: [{
    name: {
      type: String,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    date: {
      start: Date,
      end: Date
    },
    price: {
      type: Number,
      min: 0
    }
  }],
  images: [{
    type: String,
    trim: true
  }],
  mainImage: {
    type: String,
    trim: true
  },
  gallery: [{
    url: {
      type: String,
      trim: true
    },
    caption: {
      type: String,
      trim: true
    },
    category: {
      type: String,
      enum: ['Interior', 'Exterior', 'Food', 'Atmosphere', 'Events'],
      trim: true
    }
  }],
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
    },
    photos: [{
      type: String,
      trim: true
    }]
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
  popularity: {
    type: Number,
    default: 0,
    min: 0
  },
  tags: [{
    type: String,
    trim: true
  }],
  nearbyPlaces: [{
    place: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Place'
    },
    distance: {
      type: Number
    }
  }],
  transportation: {
    publicTransport: {
      available: {
        type: Boolean,
        default: false
      },
      stations: [{
        type: String,
        trim: true
      }]
    },
    parking: {
      available: {
        type: Boolean,
        default: false
      },
      type: {
        type: String,
        enum: ['Street', 'Lot', 'Garage', 'Valet'],
        trim: true
      },
      fee: {
        type: Number,
        min: 0
      }
    }
  },
  accessibility: {
    wheelchair: {
      type: Boolean,
      default: false
    },
    hearing: {
      type: Boolean,
      default: false
    },
    visual: {
      type: Boolean,
      default: false
    },
    mobility: {
      type: Boolean,
      default: false
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  verified: {
    type: Boolean,
    default: false
  },
  seo: {
    title: {
      type: String,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    keywords: [{
      type: String,
      trim: true
    }]
  }
}, {
  timestamps: true
});

// Index for search optimization
placeSchema.index({ 
  name: 'text', 
  description: 'text',
  'location.city': 'text',
  tags: 'text'
});

placeSchema.index({ 
  type: 1, 
  category: 1,
  'location.city': 1,
  averageRating: -1
});

placeSchema.index({ 
  'location.coordinates': '2dsphere' 
});

// Virtual for full address
placeSchema.virtual('fullAddress').get(function() {
  const parts = [
    this.location.address,
    this.location.city,
    this.location.state,
    this.location.country
  ].filter(part => part);
  
  return parts.join(', ');
});

// Virtual for current status
placeSchema.virtual('isOpen').get(function() {
  const now = new Date();
  const day = now.toLocaleLowerCase().slice(0, 3);
  const currentTime = now.toTimeString().slice(0, 5);
  
  const todayHours = this.hours[day];
  if (!todayHours || todayHours.closed) return false;
  
  if (!todayHours.open || !todayHours.close) return true;
  
  return currentTime >= todayHours.open && currentTime <= todayHours.close;
});

// Virtual for price display
placeSchema.virtual('priceDisplay').get(function() {
  if (this.pricing.range) return this.pricing.range;
  if (this.pricing.averageCost) return `$${this.pricing.averageCost}`;
  return 'Varies';
});

// Method to update average rating
placeSchema.methods.updateAverageRating = function() {
  if (this.reviews.length === 0) {
    this.averageRating = 0;
    this.totalReviews = 0;
    return;
  }
  
  const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
  this.averageRating = totalRating / this.reviews.length;
  this.totalReviews = this.reviews.length;
};

// Method to calculate distance from coordinates
placeSchema.methods.calculateDistance = function(lat, lng) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat - this.location.coordinates.latitude) * Math.PI / 180;
  const dLng = (lng - this.location.coordinates.longitude) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(this.location.coordinates.latitude * Math.PI / 180) * 
            Math.cos(lat * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Ensure virtual fields are serialized
placeSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Place', placeSchema); 