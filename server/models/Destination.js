const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Destination name is required'],
    trim: true
  },
  country: {
    type: String,
    required: [true, 'Country is required'],
    trim: true
  },
  region: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Destination description is required'],
    trim: true
  },
  shortDescription: {
    type: String,
    trim: true
  },
  location: {
    coordinates: {
      latitude: {
        type: Number,
        required: [true, 'Latitude is required']
      },
      longitude: {
        type: Number,
        required: [true, 'Longitude is required']
      }
    },
    timezone: {
      type: String,
      trim: true
    },
    elevation: {
      type: Number
    }
  },
  climate: {
    type: {
      type: String,
      enum: ['Tropical', 'Temperate', 'Desert', 'Mediterranean', 'Alpine', 'Arctic'],
      trim: true
    },
    averageTemperature: {
      summer: Number,
      winter: Number,
      spring: Number,
      fall: Number
    },
    rainfall: {
      type: String,
      enum: ['Low', 'Moderate', 'High'],
      trim: true
    }
  },
  bestTimeToVisit: {
    months: [{
      type: String,
      enum: ['January', 'February', 'March', 'April', 'May', 'June', 
             'July', 'August', 'September', 'October', 'November', 'December']
    }],
    reason: {
      type: String,
      trim: true
    }
  },
  attractions: [{
    name: {
      type: String,
      required: [true, 'Attraction name is required'],
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    type: {
      type: String,
      enum: ['Historical', 'Natural', 'Cultural', 'Entertainment', 'Shopping', 'Food'],
      trim: true
    },
    image: {
      type: String,
      trim: true
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    price: {
      type: Number,
      min: 0,
      default: 0
    },
    location: {
      coordinates: {
        latitude: Number,
        longitude: Number
      },
      address: String
    }
  }],
  activities: [{
    name: {
      type: String,
      required: [true, 'Activity name is required'],
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    type: {
      type: String,
      enum: ['Adventure', 'Cultural', 'Relaxation', 'Educational', 'Entertainment'],
      trim: true
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Moderate', 'Challenging', 'Difficult'],
      default: 'Easy'
    },
    duration: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      min: 0,
      default: 0
    },
    image: {
      type: String,
      trim: true
    }
  }],
  culture: {
    language: [{
      type: String,
      trim: true
    }],
    currency: {
      type: String,
      trim: true
    },
    religion: [{
      type: String,
      trim: true
    }],
    customs: [{
      type: String,
      trim: true
    }],
    cuisine: [{
      type: String,
      trim: true
    }]
  },
  transportation: {
    airport: {
      name: {
        type: String,
        trim: true
      },
      code: {
        type: String,
        trim: true
      },
      distance: {
        type: Number
      }
    },
    publicTransport: {
      available: {
        type: Boolean,
        default: false
      },
      types: [{
        type: String,
        enum: ['Bus', 'Train', 'Metro', 'Tram', 'Ferry'],
        trim: true
      }]
    },
    carRental: {
      available: {
        type: Boolean,
        default: false
      },
      requirements: [{
        type: String,
        trim: true
      }]
    }
  },
  accommodation: {
    types: [{
      type: String,
      enum: ['Hotel', 'Resort', 'Hostel', 'Apartment', 'Villa', 'Campsite'],
      trim: true
    }],
    priceRange: {
      budget: {
        type: Number,
        min: 0
      },
      luxury: {
        type: Number,
        min: 0
      }
    }
  },
  safety: {
    level: {
      type: String,
      enum: ['Very Safe', 'Safe', 'Moderate', 'Caution', 'Dangerous'],
      default: 'Safe'
    },
    warnings: [{
      type: String,
      trim: true
    }],
    emergencyNumbers: [{
      type: String,
      trim: true
    }]
  },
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
      enum: ['Landscape', 'Culture', 'Food', 'Activities', 'Accommodation'],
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
  popularity: {
    type: Number,
    default: 0,
    min: 0
  },
  tags: [{
    type: String,
    trim: true
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  featured: {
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
destinationSchema.index({ 
  name: 'text', 
  country: 'text', 
  description: 'text',
  tags: 'text'
});

destinationSchema.index({ 
  country: 1, 
  averageRating: -1,
  popularity: -1
});

destinationSchema.index({ 
  'location.coordinates': '2dsphere' 
});

// Virtual for full location name
destinationSchema.virtual('fullLocation').get(function() {
  if (this.region) {
    return `${this.name}, ${this.region}, ${this.country}`;
  }
  return `${this.name}, ${this.country}`;
});

// Virtual for price range display
destinationSchema.virtual('priceRangeDisplay').get(function() {
  if (!this.accommodation.priceRange.budget || !this.accommodation.priceRange.luxury) {
    return 'Varies';
  }
  return `$${this.accommodation.priceRange.budget} - $${this.accommodation.priceRange.luxury}`;
});

// Method to update average rating
destinationSchema.methods.updateAverageRating = function() {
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
destinationSchema.methods.calculateDistance = function(lat, lng) {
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
destinationSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Destination', destinationSchema); 