const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: [true, 'Booking is required']
  },
  paymentId: {
    type: String,
    required: [true, 'Payment ID is required'],
    unique: true,
    trim: true
  },
  amount: {
    type: Number,
    required: [true, 'Payment amount is required'],
    min: 0
  },
  currency: {
    type: String,
    default: 'USD',
    trim: true
  },
  method: {
    type: String,
    enum: ['Credit Card', 'Debit Card', 'PayPal', 'Bank Transfer', 'Cash', 'Digital Wallet'],
    required: [true, 'Payment method is required']
  },
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Completed', 'Failed', 'Cancelled', 'Refunded'],
    default: 'Pending'
  },
  gateway: {
    name: {
      type: String,
      enum: ['Stripe', 'PayPal', 'Square', 'Authorize.net', 'Razorpay', 'Other'],
      required: [true, 'Payment gateway is required']
    },
    transactionId: {
      type: String,
      trim: true
    },
    responseCode: {
      type: String,
      trim: true
    },
    responseMessage: {
      type: String,
      trim: true
    }
  },
  cardDetails: {
    last4: {
      type: String,
      trim: true
    },
    brand: {
      type: String,
      enum: ['Visa', 'Mastercard', 'American Express', 'Discover', 'Other'],
      trim: true
    },
    expiryMonth: {
      type: Number,
      min: 1,
      max: 12
    },
    expiryYear: {
      type: Number,
      min: 2020
    },
    holderName: {
      type: String,
      trim: true
    }
  },
  billingAddress: {
    firstName: {
      type: String,
      trim: true
    },
    lastName: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    address: {
      line1: {
        type: String,
        trim: true
      },
      line2: {
        type: String,
        trim: true
      },
      city: {
        type: String,
        trim: true
      },
      state: {
        type: String,
        trim: true
      },
      country: {
        type: String,
        trim: true
      },
      zipCode: {
        type: String,
        trim: true
      }
    }
  },
  fees: {
    processing: {
      type: Number,
      default: 0,
      min: 0
    },
    currency: {
      type: Number,
      default: 0,
      min: 0
    },
    total: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  refund: {
    amount: {
      type: Number,
      default: 0,
      min: 0
    },
    reason: {
      type: String,
      enum: ['Customer Request', 'Service Cancellation', 'Technical Issue', 'Fraud', 'Other'],
      trim: true
    },
    processedBy: {
      type: String,
      enum: ['Customer', 'Admin', 'System'],
      trim: true
    },
    processedAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Completed', 'Failed'],
      default: 'Pending'
    }
  },
  security: {
    ipAddress: {
      type: String,
      trim: true
    },
    userAgent: {
      type: String,
      trim: true
    },
    deviceFingerprint: {
      type: String,
      trim: true
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100
    },
    flagged: {
      type: Boolean,
      default: false
    }
  },
  metadata: {
    source: {
      type: String,
      enum: ['Web', 'Mobile App', 'Phone', 'In-Person'],
      default: 'Web'
    },
    campaign: {
      type: String,
      trim: true
    },
    coupon: {
      type: String,
      trim: true
    },
    discount: {
      type: Number,
      min: 0,
      default: 0
    },
    notes: {
      type: String,
      trim: true
    }
  },
  timeline: [{
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Completed', 'Failed', 'Cancelled', 'Refunded'],
      required: [true, 'Status is required']
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    description: {
      type: String,
      trim: true
    },
    performedBy: {
      type: String,
      trim: true
    }
  }],
  notifications: [{
    type: {
      type: String,
      enum: ['Email', 'SMS', 'Push', 'Webhook'],
      trim: true
    },
    sent: {
      type: Boolean,
      default: false
    },
    sentAt: {
      type: Date
    },
    recipient: {
      type: String,
      trim: true
    },
    content: {
      type: String,
      trim: true
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for search optimization
paymentSchema.index({ 
  user: 1, 
  status: 1,
  createdAt: -1
});

paymentSchema.index({ 
  paymentId: 1 
});

paymentSchema.index({ 
  'gateway.transactionId': 1 
});

paymentSchema.index({ 
  booking: 1 
});

// Pre-save middleware to generate payment ID
paymentSchema.pre('save', async function(next) {
  if (this.isNew && !this.paymentId) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.paymentId = `PAY${year}${month}${day}${random}`;
  }
  next();
});

// Pre-save middleware to update timeline
paymentSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    this.timeline.push({
      status: this.status,
      timestamp: new Date(),
      description: `Payment status changed to ${this.status}`,
      performedBy: 'System'
    });
  }
  next();
});

// Virtual for total amount with fees
paymentSchema.virtual('totalAmount').get(function() {
  return this.amount + this.fees.total;
});

// Virtual for masked card number
paymentSchema.virtual('maskedCard').get(function() {
  if (!this.cardDetails.last4) return null;
  return `**** **** **** ${this.cardDetails.last4}`;
});

// Virtual for payment summary
paymentSchema.virtual('summary').get(function() {
  return {
    paymentId: this.paymentId,
    amount: this.amount,
    currency: this.currency,
    method: this.method,
    status: this.status,
    createdAt: this.createdAt
  };
});

// Method to process refund
paymentSchema.methods.processRefund = async function(amount, reason, processedBy) {
  if (this.status !== 'Completed') {
    throw new Error('Payment must be completed to process refund');
  }
  
  if (amount > this.amount) {
    throw new Error('Refund amount cannot exceed payment amount');
  }
  
  this.refund.amount = amount;
  this.refund.reason = reason;
  this.refund.processedBy = processedBy;
  this.refund.processedAt = new Date();
  this.refund.status = 'Processing';
  
  // Update timeline
  this.timeline.push({
    status: 'Refunded',
    timestamp: new Date(),
    description: `Refund processed for $${amount} - ${reason}`,
    performedBy: processedBy
  });
  
  await this.save();
  return this;
};

// Method to send payment confirmation
paymentSchema.methods.sendConfirmation = async function() {
  this.notifications.push({
    type: 'Email',
    sent: true,
    sentAt: new Date(),
    recipient: this.billingAddress.email,
    content: `Payment confirmation for ${this.paymentId}`
  });
  
  await this.save();
};

// Method to validate payment data
paymentSchema.methods.validatePayment = function() {
  const errors = [];
  
  if (this.amount <= 0) {
    errors.push('Payment amount must be greater than 0');
  }
  
  if (!this.billingAddress.email) {
    errors.push('Billing email is required');
  }
  
  if (this.method === 'Credit Card' || this.method === 'Debit Card') {
    if (!this.cardDetails.last4) {
      errors.push('Card details are required');
    }
  }
  
  return errors;
};

// Ensure virtual fields are serialized
paymentSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    // Remove sensitive information
    delete ret.cardDetails;
    delete ret.security;
    return ret;
  }
});

module.exports = mongoose.model('Payment', paymentSchema); 