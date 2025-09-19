const express = require('express');
const Hotel = require('../models/Hotel');
const router = express.Router();

// Get all hotels with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      city,
      country,
      stars,
      priceMin,
      priceMax,
      amenities,
      sortBy = 'averageRating',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (city) {
      filter['location.city'] = { $regex: city, $options: 'i' };
    }

    if (country) {
      filter['location.country'] = { $regex: country, $options: 'i' };
    }

    if (stars) {
      filter.stars = parseInt(stars);
    }

    if (priceMin || priceMax) {
      filter['roomTypes.price.perNight'] = {};
      if (priceMin) filter['roomTypes.price.perNight'].$gte = parseFloat(priceMin);
      if (priceMax) filter['roomTypes.price.perNight'].$lte = parseFloat(priceMax);
    }

    if (amenities) {
      const amenityArray = amenities.split(',');
      amenityArray.forEach(amenity => {
        filter[`amenities.${amenity}`] = true;
      });
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const hotels = await Hotel.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Hotel.countDocuments(filter);

    res.json({
      hotels,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get hotels error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get hotel by ID
router.get('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    
    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    res.json(hotel);
  } catch (error) {
    console.error('Get hotel error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search hotels
router.get('/search/query', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const hotels = await Hotel.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { 'location.city': { $regex: q, $options: 'i' } },
        { 'location.country': { $regex: q, $options: 'i' } },
        { chain: { $regex: q, $options: 'i' } }
      ],
      isActive: true
    }).limit(20);

    res.json(hotels);
  } catch (error) {
    console.error('Search hotels error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get featured hotels
router.get('/featured/list', async (req, res) => {
  try {
    const hotels = await Hotel.find({ 
      featured: true, 
      isActive: true 
    })
    .sort({ averageRating: -1 })
    .limit(10);

    res.json(hotels);
  } catch (error) {
    console.error('Get featured hotels error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get popular destinations
router.get('/popular/destinations', async (req, res) => {
  try {
    const popularDestinations = await Hotel.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: {
            city: '$location.city',
            country: '$location.country'
          },
          count: { $sum: 1 },
          avgRating: { $avg: '$averageRating' },
          avgPrice: { $avg: '$roomTypes.price.perNight' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json(popularDestinations);
  } catch (error) {
    console.error('Get popular destinations error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get cities
router.get('/cities/list', async (req, res) => {
  try {
    const cities = await Hotel.distinct('location.city', { isActive: true });
    res.json(cities.sort());
  } catch (error) {
    console.error('Get cities error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get countries
router.get('/countries/list', async (req, res) => {
  try {
    const countries = await Hotel.distinct('location.country', { isActive: true });
    res.json(countries.sort());
  } catch (error) {
    console.error('Get countries error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get hotel chains
router.get('/chains/list', async (req, res) => {
  try {
    const chains = await Hotel.distinct('chain', { 
      isActive: true, 
      chain: { $ne: null, $ne: '' } 
    });
    res.json(chains.sort());
  } catch (error) {
    console.error('Get chains error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new hotel (Admin only)
router.post('/', async (req, res) => {
  try {
    const hotel = new Hotel(req.body);
    await hotel.save();
    
    res.status(201).json({
      message: 'Hotel created successfully',
      hotel
    });
  } catch (error) {
    console.error('Create hotel error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update hotel (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    res.json({
      message: 'Hotel updated successfully',
      hotel
    });
  } catch (error) {
    console.error('Update hotel error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete hotel (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndDelete(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    res.json({ message: 'Hotel deleted successfully' });
  } catch (error) {
    console.error('Delete hotel error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add review to hotel
router.post('/:id/reviews', async (req, res) => {
  try {
    const { rating, comment, userId } = req.body;
    
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    // Check if user already reviewed
    const existingReview = hotel.reviews.find(review => 
      review.user.toString() === userId
    );

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this hotel' });
    }

    // Add review
    hotel.reviews.push({
      user: userId,
      rating,
      comment,
      date: new Date()
    });

    // Update average rating
    hotel.updateAverageRating();
    await hotel.save();

    res.json({
      message: 'Review added successfully',
      hotel
    });
  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update room availability
router.patch('/:id/rooms', async (req, res) => {
  try {
    const { roomTypeIndex, count } = req.body;
    
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    if (!hotel.roomTypes[roomTypeIndex]) {
      return res.status(400).json({ message: 'Invalid room type' });
    }

    hotel.roomTypes[roomTypeIndex].availableRooms = Math.max(0, hotel.roomTypes[roomTypeIndex].availableRooms - count);
    await hotel.save();

    res.json({
      message: 'Room availability updated',
      available: hotel.roomTypes[roomTypeIndex].availableRooms
    });
  } catch (error) {
    console.error('Update rooms error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 