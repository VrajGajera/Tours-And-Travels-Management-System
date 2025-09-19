const express = require('express');
const Booking = require('../models/Booking');
const emailService = require('../services/emailService');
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

// Get all bookings for a user
router.get('/user', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    // Build filter object
    const filter = { user: req.user._id };

    if (status) {
      filter.status = status;
    }

    // Execute query with pagination
    const bookings = await Booking.find(filter)
      .populate('service')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Booking.countDocuments(filter);

    res.json({
      bookings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get booking by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', '-password')
      .populate('service');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking or is admin
    if (booking.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new booking
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      type,
      service,
      serviceModel,
      passengers,
      travelDetails,
      pricing,
      specialRequests
    } = req.body;

    const booking = new Booking({
      user: req.user._id,
      type,
      service,
      serviceModel,
      passengers,
      travelDetails,
      pricing,
      specialRequests
    });

    await booking.save();

    // Send booking confirmation email
    try {
      // Get user details
      const User = require('../models/User');
      const user = await User.findById(req.user._id).select('-password');
      
      // Get service details based on booking type
      let serviceModel = null;
      switch (booking.type) {
        case 'Flight':
          const Flight = require('../models/Flight');
          serviceModel = await Flight.findById(booking.service);
          break;
        case 'Hotel':
          const Hotel = require('../models/Hotel');
          serviceModel = await Hotel.findById(booking.service);
          break;
        case 'Package':
          const Package = require('../models/Package');
          serviceModel = await Package.findById(booking.service);
          break;
        case 'Destination':
          const Destination = require('../models/Destination');
          serviceModel = await Destination.findById(booking.service);
          break;
        case 'Place':
          const Place = require('../models/Place');
          serviceModel = await Place.findById(booking.service);
          break;
      }

      // Generate service details HTML
      const serviceDetails = emailService.generateServiceDetails(booking, serviceModel);
      
      // Send email
      await emailService.sendBookingConfirmation(booking, user, serviceDetails);
    } catch (emailError) {
      console.error('Failed to send booking confirmation email:', emailError);
      // Don't fail the booking if email fails
    }

    res.status(201).json({
      message: 'Booking created successfully. Confirmation email sent!',
      booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update booking
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking or is admin
    if (booking.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Booking updated successfully',
      booking: updatedBooking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel booking
router.patch('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { reason } = req.body;
    
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking or is admin
    if (booking.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    booking.status = 'Cancelled';
    booking.cancellation.reason = reason;
    booking.cancellation.cancelledBy = req.user.isAdmin ? 'Admin' : 'Customer';
    booking.cancellation.cancellationDate = new Date();

    await booking.save();

    // Send booking cancellation email
    try {
      // Get user details
      const User = require('../models/User');
      const user = await User.findById(req.user._id).select('-password');
      
      // Send cancellation email
      await emailService.sendBookingCancellation(booking, user, reason);
    } catch (emailError) {
      console.error('Failed to send booking cancellation email:', emailError);
      // Don't fail the cancellation if email fails
    }

    res.json({
      message: 'Booking cancelled successfully. Cancellation email sent!',
      booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get booking statistics
router.get('/stats/user', authenticateToken, async (req, res) => {
  try {
    const stats = await Booking.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$pricing.totalAmount' }
        }
      }
    ]);

    const totalBookings = await Booking.countDocuments({ user: req.user._id });
    const totalSpent = await Booking.aggregate([
      { $match: { user: req.user._id, status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$pricing.totalAmount' } } }
    ]);

    res.json({
      stats,
      totalBookings,
      totalSpent: totalSpent[0]?.total || 0
    });
  } catch (error) {
    console.error('Get booking stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Admin: Get all bookings
router.get('/admin/all', authenticateToken, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const { page = 1, limit = 10, status, type } = req.query;

    // Build filter object
    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (type) {
      filter.type = type;
    }

    // Execute query with pagination
    const bookings = await Booking.find(filter)
      .populate('user', 'firstName lastName email')
      .populate('service')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Booking.countDocuments(filter);

    res.json({
      bookings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 