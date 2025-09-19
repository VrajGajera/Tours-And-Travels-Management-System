const express = require('express');
const Place = require('../models/Place');
const router = express.Router();

// Get all places with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      category,
      city,
      priceRange,
      sortBy = 'averageRating',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (type) {
      filter.type = type;
    }

    if (category) {
      filter.category = category;
    }

    if (city) {
      filter['location.city'] = { $regex: city, $options: 'i' };
    }

    if (priceRange) {
      filter['pricing.range'] = priceRange;
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const places = await Place.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Place.countDocuments(filter);

    res.json({
      places,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get places error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get place by ID
router.get('/:id', async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    
    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json(place);
  } catch (error) {
    console.error('Get place error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get featured places
router.get('/featured/list', async (req, res) => {
  try {
    const places = await Place.find({ 
      featured: true, 
      isActive: true 
    })
    .sort({ averageRating: -1 })
    .limit(10);

    res.json(places);
  } catch (error) {
    console.error('Get featured places error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get place types
router.get('/types/list', async (req, res) => {
  try {
    const types = await Place.distinct('type', { isActive: true });
    res.json(types);
  } catch (error) {
    console.error('Get place types error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get place categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Place.distinct('category', { isActive: true });
    res.json(categories);
  } catch (error) {
    console.error('Get place categories error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new place (Admin only)
router.post('/', async (req, res) => {
  try {
    const place = new Place(req.body);
    await place.save();
    
    res.status(201).json({
      message: 'Place created successfully',
      place
    });
  } catch (error) {
    console.error('Create place error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update place (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const place = await Place.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json({
      message: 'Place updated successfully',
      place
    });
  } catch (error) {
    console.error('Update place error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete place (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json({ message: 'Place deleted successfully' });
  } catch (error) {
    console.error('Delete place error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 