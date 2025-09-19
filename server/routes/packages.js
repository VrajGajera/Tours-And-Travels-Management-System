const express = require('express');
const Package = require('../models/Package');
const router = express.Router();

// Get all packages with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      country,
      priceMin,
      priceMax,
      duration,
      sortBy = 'averageRating',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (type) {
      filter.type = type;
    }

    if (country) {
      filter['destinations.country'] = { $regex: country, $options: 'i' };
    }

    if (priceMin || priceMax) {
      filter['pricing.perPerson'] = {};
      if (priceMin) filter['pricing.perPerson'].$gte = parseFloat(priceMin);
      if (priceMax) filter['pricing.perPerson'].$lte = parseFloat(priceMax);
    }

    if (duration) {
      filter['duration.days'] = { $lte: parseInt(duration) };
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const packages = await Package.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Package.countDocuments(filter);

    res.json({
      packages,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get packages error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get package by ID
router.get('/:id', async (req, res) => {
  try {
    const package = await Package.findById(req.params.id);
    
    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json(package);
  } catch (error) {
    console.error('Get package error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get featured packages
router.get('/featured/list', async (req, res) => {
  try {
    const packages = await Package.find({ 
      featured: true, 
      isActive: true 
    })
    .sort({ averageRating: -1 })
    .limit(10);

    res.json(packages);
  } catch (error) {
    console.error('Get featured packages error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get package types
router.get('/types/list', async (req, res) => {
  try {
    const types = await Package.distinct('type', { isActive: true });
    res.json(types);
  } catch (error) {
    console.error('Get package types error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new package (Admin only)
router.post('/', async (req, res) => {
  try {
    const package = new Package(req.body);
    await package.save();
    
    res.status(201).json({
      message: 'Package created successfully',
      package
    });
  } catch (error) {
    console.error('Create package error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update package (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const package = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json({
      message: 'Package updated successfully',
      package
    });
  } catch (error) {
    console.error('Update package error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete package (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const package = await Package.findByIdAndDelete(req.params.id);

    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json({ message: 'Package deleted successfully' });
  } catch (error) {
    console.error('Delete package error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 