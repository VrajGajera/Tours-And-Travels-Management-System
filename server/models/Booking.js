const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  bookingNumber: {
    type: String,
    required: [true, 'Booking number is required'],
    unique: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['Flight', 'Hotel', 'Package', 'Destination', 'Place'],
    required: [true, 'Booking type is required']
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'serviceModel',
    required: [true, 'Service is required']
  },
  serviceModel: {
    type: String,
    required: [true, 'Service model is required'],
    enum: ['Flight', 'Hotel', 'Package', 'Destination', 'Place']
  },
  passengers: [{
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Date of birth is required']
    },
    passportNumber: {
      type: String,
      trim: true
    },
    nationality: {
      type: String,
      trim: true
    },
    seatPreference: {
      type: String,
      enum: ['Window', 'Aisle', 'Middle', 'No Preference'],
      default: 'No Preference'
    },
    mealPreference: {
      type: String,
      enum: ['Regular', 'Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Gluten-Free', 'No Preference'],
      default: 'No Preference'
    },
    specialAssistance: {
      type: Boolean,
      default: false
    },
    assistanceDetails: {
      type: String,
      trim: true
    }
  }],
  travelDetails: {
    departureDate: {
      type: Date,
      required: [true, 'Departure date is required']
    },
    returnDate: {
      type: Date
    },
    departureLocation: {
      type: String,
      trim: true
    },
    arrivalLocation: {
      type: String,
      trim: true
    },
    checkInDate: {
      type: Date
    },
    checkOutDate: {
      type: Date
    },
    roomType: {
      type: String,
      trim: true
    },
    numberOfRooms: {
      type: Number,
      min: 1,
      default: 1
    },
    numberOfGuests: {
      adults: {
        type: Number,
        min: 1,
        default: 1
      },
      children: {
        type: Number,
        min: 0,
        default: 0
      },
      infants: {
        type: Number,
        min: 0,
        default: 0
      }
    }
  },
  pricing: {
    basePrice: {
      type: Number,
      required: [true, 'Base price is required'],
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
    },
    discounts: {
      type: Number,
      default: 0,
      min: 0
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required'],
      min: 0
    },
    currency: {
      type: String,
      default: 'USD',
      trim: true
    }
  },
  payment: {
    method: {
      type: String,
      enum: ['Credit Card', 'Debit Card', 'PayPal', 'Bank Transfer', 'Cash'],
      required: [true, 'Payment method is required']
    },
    status: {
      type: String,
      enum: ['Pending', 'Completed', 'Failed', 'Refunded', 'Cancelled'],
      default: 'Pending'
    },
    transactionId: {
      type: String,
      trim: true
    },
    paymentDate: {
      type: Date
    },
    refundAmount: {
      type: Number,
      min: 0,
      default: 0
    },
    refundDate: {
      type: Date
    }
  },
  status: {
    type: String,
    enum: ['Confirmed', 'Pending', 'Cancelled', 'Completed', 'No-Show'],
    default: 'Pending'
  },
  cancellation: {
    allowed: {
      type: Boolean,
      default: true
    },
    deadline: {
      type: Date
    },
    penalty: {
      type: Number,
      min: 0,
      default: 0
    },
    reason: {
      type: String,
      trim: true
    },
    cancelledBy: {
      type: String,
      enum: ['Customer', 'System', 'Admin'],
      trim: true
    },
    cancellationDate: {
      type: Date
    }
  },
  specialRequests: [{
    type: String,
    trim: true
  }],
  notes: {
    customer: {
      type: String,
      trim: true
    },
    admin: {
      type: String,
      trim: true
    }
  },
  documents: [{
    name: {
      type: String,
      trim: true
    },
    url: {
      type: String,
      trim: true
    },
    type: {
      type: String,
      enum: ['Ticket', 'Voucher', 'Receipt', 'Itinerary', 'Other'],
      trim: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  insurance: {
    included: {
      type: Boolean,
      default: false
    },
    provider: {
      type: String,
      trim: true
    },
    policyNumber: {
      type: String,
      trim: true
    },
    coverage: {
      type: String,
      trim: true
    },
    premium: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  loyalty: {
    pointsEarned: {
      type: Number,
      default: 0,
      min: 0
    },
    pointsRedeemed: {
      type: Number,
      default: 0,
      min: 0
    },
    tierUpgrade: {
      type: Boolean,
      default: false
    }
  },
  communication: {
    emailSent: {
      type: Boolean,
      default: false
    },
    smsSent: {
      type: Boolean,
      default: false
    },
    reminders: [{
      type: {
        type: String,
        enum: ['Email', 'SMS', 'Push'],
        trim: true
      },
      sentAt: {
        type: Date,
        default: Date.now
      },
      content: {
        type: String,
        trim: true
      }
    }]
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for search optimization
bookingSchema.index({ 
  user: 1, 
  status: 1,
  'travelDetails.departureDate': 1
});

bookingSchema.index({ 
  bookingNumber: 1 
});

bookingSchema.index({ 
  'payment.status': 1,
  status: 1
});

// Pre-save middleware to generate booking number
bookingSchema.pre('save', async function(next) {
  if (this.isNew && !this.bookingNumber) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.bookingNumber = `BK${year}${month}${day}${random}`;
  }
  next();
});

// Virtual for passenger count
bookingSchema.virtual('totalPassengers').get(function() {
  if (!this.passengers) return 0;
  return this.passengers.length;
});

// Virtual for travel duration
bookingSchema.virtual('duration').get(function() {
  if (!this.travelDetails.departureDate || !this.travelDetails.returnDate) {
    return null;
  }
  
  const diffTime = Math.abs(this.travelDetails.returnDate - this.travelDetails.departureDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for booking summary
bookingSchema.virtual('summary').get(function() {
  return {
    bookingNumber: this.bookingNumber,
    type: this.type,
    status: this.status,
    totalAmount: this.pricing.totalAmount,
    departureDate: this.travelDetails.departureDate,
    passengers: this.totalPassengers
  };
});

// Method to calculate refund amount
bookingSchema.methods.calculateRefund = function() {
  if (this.status !== 'Cancelled') return 0;
  
  const cancellationDate = this.cancellation.cancellationDate;
  const departureDate = this.travelDetails.departureDate;
  
  if (!cancellationDate || !departureDate) return 0;
  
  const daysUntilDeparture = Math.ceil((departureDate - cancellationDate) / (1000 * 60 * 60 * 24));
  
  // Simple refund policy - can be customized
  if (daysUntilDeparture >= 7) {
    return this.pricing.totalAmount * 0.9; // 90% refund
  } else if (daysUntilDeparture >= 3) {
    return this.pricing.totalAmount * 0.5; // 50% refund
  } else {
    return 0; // No refund
  }
};

// Method to send booking confirmation
bookingSchema.methods.sendConfirmation = async function() {
  // This would integrate with email service
  this.communication.emailSent = true;
  this.communication.reminders.push({
    type: 'Email',
    content: `Booking confirmation for ${this.bookingNumber}`,
    sentAt: new Date()
  });
  await this.save();
};

// Ensure virtual fields are serialized
bookingSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Booking', bookingSchema); 