const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Package name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Package description is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['Adventure', 'Relaxation', 'Cultural', 'Honeymoon', 'Family', 'Business', 'Luxury', 'Budget'],
    required: [true, 'Package type is required']
  },
  duration: {
    days: {
      type: Number,
      required: [true, 'Duration in days is required'],
      min: 1
    },
    nights: {
      type: Number,
      required: [true, 'Duration in nights is required'],
      min: 0
    }
  },
  destinations: [{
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
    description: {
      type: String,
      trim: true
    },
    image: {
      type: String,
      trim: true
    },
    duration: {
      type: Number, // days spent in this destination
      min: 1
    }
  }],
  itinerary: [{
    day: {
      type: Number,
      required: [true, 'Day number is required'],
      min: 1
    },
    title: {
      type: String,
      required: [true, 'Day title is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Day description is required'],
      trim: true
    },
    activities: [{
      type: String,
      trim: true
    }],
    meals: {
      breakfast: {
        type: Boolean,
        default: false
      },
      lunch: {
        type: Boolean,
        default: false
      },
      dinner: {
        type: Boolean,
        default: false
      }
    },
    accommodation: {
      type: String,
      trim: true
    },
    transportation: {
      type: String,
      trim: true
    }
  }],
  inclusions: [{
    type: String,
    trim: true
  }],
  exclusions: [{
    type: String,
    trim: true
  }],
  pricing: {
    basePrice: {
      type: Number,
      required: [true, 'Base price is required'],
      min: 0
    },
    perPerson: {
      type: Number,
      required: [true, 'Price per person is required'],
      min: 0
    },
    singleSupplement: {
      type: Number,
      default: 0,
      min: 0
    },
    childDiscount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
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
  capacity: {
    min: {
      type: Number,
      required: [true, 'Minimum capacity is required'],
      min: 1
    },
    max: {
      type: Number,
      required: [true, 'Maximum capacity is required'],
      min: 1
    },
    current: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  dates: [{
    startDate: {
      type: Date,
      required: [true, 'Start date is required']
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required']
    },
    available: {
      type: Boolean,
      default: true
    },
    price: {
      type: Number,
      min: 0
    }
  }],
  difficulty: {
    type: String,
    enum: ['Easy', 'Moderate', 'Challenging', 'Difficult'],
    default: 'Easy'
  },
  ageGroup: {
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 100
    }
  },
  requirements: [{
    type: String,
    trim: true
  }],
  highlights: [{
    type: String,
    trim: true
  }],
  images: [{
    type: String,
    trim: true
  }],
  mainImage: {
    type: String,
    trim: true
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
  cancellationPolicy: {
    type: String,
    trim: true
  },
  terms: {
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
  },
  discount: {
    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    validUntil: {
      type: Date
    }
  }
}, {
  timestamps: true
});

// Index for search optimization
packageSchema.index({ 
  type: 1, 
  'destinations.country': 1,
  averageRating: -1,
  'pricing.perPerson': 1
});

packageSchema.index({ 
  name: 'text', 
  description: 'text',
  'destinations.name': 'text'
});

// Virtual for discounted price
packageSchema.virtual('discountedPrice').get(function() {
  if (!this.discount || !this.discount.percentage || this.discount.percentage === 0) {
    return this.pricing.perPerson;
  }
  
  if (this.discount.validUntil && new Date() > this.discount.validUntil) {
    return this.pricing.perPerson;
  }
  
  const discountAmount = (this.pricing.perPerson * this.discount.percentage) / 100;
  return this.pricing.perPerson - discountAmount;
});

// Virtual for total price with taxes and fees
packageSchema.virtual('totalPrice').get(function() {
  const basePrice = this.discountedPrice || this.pricing.perPerson;
  return basePrice + this.pricing.taxes + this.pricing.fees;
});

// Virtual for availability status
packageSchema.virtual('isAvailable').get(function() {
  return this.isActive && this.capacity.current < this.capacity.max;
});

// Method to update average rating
packageSchema.methods.updateAverageRating = function() {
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
packageSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Package', packageSchema); 