const express = require('express');
const Flight = require('../models/Flight');
const router = express.Router();

// Get all flights with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      departure,
      arrival,
      date,
      airline,
      priceMin,
      priceMax,
      sortBy = 'departureTime',
      sortOrder = 'asc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (departure) {
      filter['departureAirport.city'] = { $regex: departure, $options: 'i' };
    }

    if (arrival) {
      filter['arrivalAirport.city'] = { $regex: arrival, $options: 'i' };
    }

    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      
      filter.departureTime = {
        $gte: searchDate,
        $lt: nextDay
      };
    }

    if (airline) {
      filter.airline = { $regex: airline, $options: 'i' };
    }

    if (priceMin || priceMax) {
      filter['seats.economy.price'] = {};
      if (priceMin) filter['seats.economy.price'].$gte = parseFloat(priceMin);
      if (priceMax) filter['seats.economy.price'].$lte = parseFloat(priceMax);
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const flights = await Flight.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Flight.countDocuments(filter);

    res.json({
      flights,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get flights error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get flight by ID
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    res.json(flight);
  } catch (error) {
    console.error('Get flight error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search flights
router.get('/search/query', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const flights = await Flight.find({
      $or: [
        { airline: { $regex: q, $options: 'i' } },
        { flightNumber: { $regex: q, $options: 'i' } },
        { 'departureAirport.city': { $regex: q, $options: 'i' } },
        { 'arrivalAirport.city': { $regex: q, $options: 'i' } },
        { 'departureAirport.name': { $regex: q, $options: 'i' } },
        { 'arrivalAirport.name': { $regex: q, $options: 'i' } }
      ],
      isActive: true
    }).limit(20);

    res.json(flights);
  } catch (error) {
    console.error('Search flights error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get popular routes
router.get('/popular/routes', async (req, res) => {
  try {
    const popularRoutes = await Flight.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: {
            departure: '$departureAirport.city',
            arrival: '$arrivalAirport.city'
          },
          count: { $sum: 1 },
          avgPrice: { $avg: '$seats.economy.price' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json(popularRoutes);
  } catch (error) {
    console.error('Get popular routes error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get airlines
router.get('/airlines/list', async (req, res) => {
  try {
    const airlines = await Flight.distinct('airline', { isActive: true });
    res.json(airlines.sort());
  } catch (error) {
    console.error('Get airlines error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get airports
router.get('/airports/list', async (req, res) => {
  try {
    const departureAirports = await Flight.distinct('departureAirport.city', { isActive: true });
    const arrivalAirports = await Flight.distinct('arrivalAirport.city', { isActive: true });
    
    const allAirports = [...new Set([...departureAirports, ...arrivalAirports])];
    res.json(allAirports.sort());
  } catch (error) {
    console.error('Get airports error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new flight (Admin only)
router.post('/', async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    
    res.status(201).json({
      message: 'Flight created successfully',
      flight
    });
  } catch (error) {
    console.error('Create flight error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update flight (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    res.json({
      message: 'Flight updated successfully',
      flight
    });
  } catch (error) {
    console.error('Update flight error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete flight (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);

    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    res.json({ message: 'Flight deleted successfully' });
  } catch (error) {
    console.error('Delete flight error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update seat availability
router.patch('/:id/seats', async (req, res) => {
  try {
    const { classType, count } = req.body;
    
    const flight = await Flight.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    if (!flight.seats[classType]) {
      return res.status(400).json({ message: 'Invalid seat class' });
    }

    flight.seats[classType].available = Math.max(0, flight.seats[classType].available - count);
    await flight.save();

    res.json({
      message: 'Seat availability updated',
      available: flight.seats[classType].available
    });
  } catch (error) {
    console.error('Update seats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 