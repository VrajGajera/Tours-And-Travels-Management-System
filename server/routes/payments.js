const express = require('express');
const Payment = require('../models/Payment');
const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Access token required' });
    }

    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const User = require('../models/User');
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

// Get all payments for a user
router.get('/user', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    // Build filter object
    const filter = { user: req.user._id };

    if (status) {
      filter.status = status;
    }

    // Execute query with pagination
    const payments = await Payment.find(filter)
      .populate('booking')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Payment.countDocuments(filter);

    res.json({
      payments,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get user payments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get payment by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('user', '-password')
      .populate('booking');

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Check if user owns this payment or is admin
    if (payment.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(payment);
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new payment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      booking,
      amount,
      method,
      gateway,
      billingAddress,
      cardDetails
    } = req.body;

    // Validate payment data
    if (amount <= 0) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }

    const payment = new Payment({
      user: req.user._id,
      booking,
      amount,
      method,
      gateway,
      billingAddress,
      cardDetails,
      security: {
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      }
    });

    // Validate payment
    const validationErrors = payment.validatePayment();
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        message: 'Payment validation failed', 
        errors: validationErrors 
      });
    }

    await payment.save();

    res.status(201).json({
      message: 'Payment created successfully',
      payment
    });
  } catch (error) {
    console.error('Create payment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Process payment
router.post('/:id/process', authenticateToken, async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Check if user owns this payment or is admin
    if (payment.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (payment.status !== 'Pending') {
      return res.status(400).json({ message: 'Payment is not pending' });
    }

    // Simulate payment processing
    // In a real application, you would integrate with a payment gateway here
    payment.status = 'Processing';
    await payment.save();

    // Simulate processing delay
    setTimeout(async () => {
      try {
        // Simulate successful payment (90% success rate)
        const isSuccess = Math.random() > 0.1;
        
        if (isSuccess) {
          payment.status = 'Completed';
          payment.gateway.transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
          payment.gateway.responseCode = '00';
          payment.gateway.responseMessage = 'Transaction successful';
          payment.paymentDate = new Date();
        } else {
          payment.status = 'Failed';
          payment.gateway.responseCode = '51';
          payment.gateway.responseMessage = 'Insufficient funds';
        }

        await payment.save();

        // Send confirmation if successful
        if (isSuccess) {
          await payment.sendConfirmation();
        }
      } catch (error) {
        console.error('Payment processing error:', error);
      }
    }, 2000);

    res.json({
      message: 'Payment processing started',
      payment
    });
  } catch (error) {
    console.error('Process payment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Process refund
router.post('/:id/refund', authenticateToken, async (req, res) => {
  try {
    const { amount, reason } = req.body;
    
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Check if user owns this payment or is admin
    if (payment.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (payment.status !== 'Completed') {
      return res.status(400).json({ message: 'Payment must be completed to process refund' });
    }

    await payment.processRefund(amount, reason, req.user.isAdmin ? 'Admin' : 'Customer');

    res.json({
      message: 'Refund processed successfully',
      payment
    });
  } catch (error) {
    console.error('Process refund error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get payment statistics
router.get('/stats/user', authenticateToken, async (req, res) => {
  try {
    const stats = await Payment.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' }
        }
      }
    ]);

    const totalPayments = await Payment.countDocuments({ user: req.user._id });
    const totalSpent = await Payment.aggregate([
      { $match: { user: req.user._id, status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      stats,
      totalPayments,
      totalSpent: totalSpent[0]?.total || 0
    });
  } catch (error) {
    console.error('Get payment stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Admin: Get all payments
router.get('/admin/all', authenticateToken, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const { page = 1, limit = 10, status, method } = req.query;

    // Build filter object
    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (method) {
      filter.method = method;
    }

    // Execute query with pagination
    const payments = await Payment.find(filter)
      .populate('user', 'firstName lastName email')
      .populate('booking')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Payment.countDocuments(filter);

    res.json({
      payments,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get all payments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 