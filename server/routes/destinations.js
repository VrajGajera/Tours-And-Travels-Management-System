const express = require('express');
const Destination = require('../models/Destination');
const router = express.Router();

// Get all destinations with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      country,
      climate,
      sortBy = 'popularity',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (country) {
      filter.country = { $regex: country, $options: 'i' };
    }

    if (climate) {
      filter['climate.type'] = climate;
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const destinations = await Destination.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Destination.countDocuments(filter);

    res.json({
      destinations,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get destinations error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get destination by ID
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    res.json(destination);
  } catch (error) {
    console.error('Get destination error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get featured destinations
router.get('/featured/list', async (req, res) => {
  try {
    const destinations = await Destination.find({ 
      featured: true, 
      isActive: true 
    })
    .sort({ popularity: -1 })
    .limit(10);

    res.json(destinations);
  } catch (error) {
    console.error('Get featured destinations error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get countries
router.get('/countries/list', async (req, res) => {
  try {
    const countries = await Destination.distinct('country', { isActive: true });
    res.json(countries.sort());
  } catch (error) {
    console.error('Get countries error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new destination (Admin only)
router.post('/', async (req, res) => {
  try {
    const destination = new Destination(req.body);
    await destination.save();
    
    res.status(201).json({
      message: 'Destination created successfully',
      destination
    });
  } catch (error) {
    console.error('Create destination error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update destination (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    res.json({
      message: 'Destination updated successfully',
      destination
    });
  } catch (error) {
    console.error('Update destination error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete destination (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    res.json({ message: 'Destination deleted successfully' });
  } catch (error) {
    console.error('Delete destination error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 