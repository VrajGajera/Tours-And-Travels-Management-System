import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaStar, FaWifi, FaParking, FaSwimmingPool, FaUtensils, FaDumbbell, FaSpa, FaShuttleVan, FaHotel, FaMapMarkedAlt, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Navigation from '../components/Navigation';
import Payment from '../components/Payment';
import './Hotels.css';

const Hotels = () => {
  const [searchParams, setSearchParams] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    rooms: 1
  });
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    rating: 0,
    amenities: []
  });

  const amenities = [
    { id: 'wifi', name: 'Free WiFi', icon: FaWifi },
    { id: 'parking', name: 'Free Parking', icon: FaParking },
    { id: 'pool', name: 'Swimming Pool', icon: FaSwimmingPool },
    { id: 'restaurant', name: 'Restaurant', icon: FaUtensils },
    { id: 'gym', name: 'Fitness Center', icon: FaDumbbell },
    { id: 'spa', name: 'Spa', icon: FaSpa },
    { id: 'shuttle', name: 'Airport Shuttle', icon: FaShuttleVan }
  ];

  useEffect(() => {
    // Sample hotel data with more locations including Australia
    const sampleHotels = [
      {
        id: 1,
        name: "Grand Plaza Hotel",
        location: "New York, NY",
        rating: 4.8,
        price: 299 * 83, // Store in INR
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'gym'],
        description: "Luxury hotel in the heart of Manhattan with stunning city views and world-class amenities.",
        reviews: 1247,
        available: true
      },
      {
        id: 2,
        name: "Seaside Resort & Spa",
        location: "Miami Beach, FL",
        rating: 4.6,
        price: 450 * 83,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'spa', 'shuttle'],
        description: "Beachfront resort with private beach access, spa services, and tropical gardens.",
        reviews: 892,
        available: true
      },
      {
        id: 3,
        name: "Mountain View Lodge",
        location: "Aspen, CO",
        rating: 4.9,
        price: 380 * 83,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'restaurant', 'gym', 'spa'],
        description: "Cozy mountain lodge with panoramic views, ski-in/ski-out access, and rustic charm.",
        reviews: 567,
        available: true
      },
      {
        id: 4,
        name: "Urban Boutique Hotel",
        location: "San Francisco, CA",
        rating: 4.4,
        price: 220 * 83,
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'restaurant', 'gym'],
        description: "Modern boutique hotel in the trendy Mission District with local art and craft cocktails.",
        reviews: 423,
        available: true
      },
      {
        id: 5,
        name: "Historic Grand Hotel",
        location: "New Orleans, LA",
        rating: 4.7,
        price: 320 * 83,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'spa', 'shuttle'],
        description: "Elegant historic hotel in the French Quarter with jazz music and southern hospitality.",
        reviews: 756,
        available: true
      },
      {
        id: 6,
        name: "Desert Oasis Resort",
        location: "Phoenix, AZ",
        rating: 4.5,
        price: 280 * 83,
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'gym', 'spa'],
        description: "Desert resort with golf courses, spa treatments, and stunning sunset views.",
        reviews: 634,
        available: true
      },
      {
        id: 7,
        name: "Sydney Harbour Hotel",
        location: "Sydney, Australia",
        rating: 4.8,
        price: 350 * 83,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'gym', 'spa', 'shuttle'],
        description: "Luxury hotel with stunning views of Sydney Harbour and the Opera House.",
        reviews: 945,
        available: true
      },
      {
        id: 8,
        name: "Melbourne Central Hotel",
        location: "Melbourne, Australia",
        rating: 4.6,
        price: 280 * 83,
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'restaurant', 'gym'],
        description: "Modern hotel in the heart of Melbourne with easy access to shopping and dining.",
        reviews: 678,
        available: true
      },
      {
        id: 9,
        name: "Gold Coast Resort",
        location: "Gold Coast, Australia",
        rating: 4.7,
        price: 420 * 83,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'spa', 'shuttle'],
        description: "Beachfront resort on the famous Gold Coast with surfing and water sports.",
        reviews: 823,
        available: true
      },
      {
        id: 10,
        name: "Perth City Hotel",
        location: "Perth, Australia",
        rating: 4.5,
        price: 320 * 83,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        amenities: ['wifi', 'parking', 'pool', 'restaurant', 'gym'],
        description: "Contemporary hotel in Perth's business district with river views.",
        reviews: 456,
        available: true
      }
    ];
    
    setHotels(sampleHotels);
    setFilteredHotels(sampleHotels);
  }, []);

  const handleSearch = () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let filtered = hotels.filter(hotel => {
        // Location search - check if location contains the search term
        const matchesLocation = !searchParams.location || 
          hotel.location.toLowerCase().includes(searchParams.location.toLowerCase()) ||
          hotel.name.toLowerCase().includes(searchParams.location.toLowerCase());
        
        // Price range filter
        const matchesPrice = hotel.price >= filters.priceRange[0] && 
          hotel.price <= filters.priceRange[1];
        
        // Rating filter
        const matchesRating = hotel.rating >= filters.rating;
        
        // Amenities filter
        const matchesAmenities = filters.amenities.length === 0 || 
          filters.amenities.some(amenity => hotel.amenities.includes(amenity));
        
        // Date availability check (simplified - just check if dates are selected)
        const hasValidDates = !searchParams.checkIn || !searchParams.checkOut || 
          (searchParams.checkIn && searchParams.checkOut);
        
        console.log(`Hotel: ${hotel.name}`);
        console.log(`Location match: ${matchesLocation} (search: "${searchParams.location}", hotel: "${hotel.location}")`);
        console.log(`Price match: ${matchesPrice} (price: ${hotel.price}, range: ${filters.priceRange[0]}-${filters.priceRange[1]})`);
        console.log(`Rating match: ${matchesRating} (rating: ${hotel.rating}, min: ${filters.rating})`);
        console.log(`Amenities match: ${matchesAmenities}`);
        console.log(`Valid dates: ${hasValidDates}`);
        
        return matchesLocation && matchesPrice && matchesRating && matchesAmenities && hasValidDates;
      });
      
      if (filtered.length === 0) {
        // Add a placeholder hotel if no real hotels match
        const searchName = searchParams.location?.trim() ? searchParams.location : 'Your Searched Hotel';
        const randomNum = Math.floor(Math.random() * 10000);
        const randomPrice = Math.floor(Math.random() * (6000 - 2000 + 1)) + 2000;
        const caption = `Enjoy your stay at ${searchName} in ${searchName}!`;
        // Set default dates for imaginary hotel
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        const checkIn = searchParams.checkIn || today.toISOString().split('T')[0];
        const checkOut = searchParams.checkOut || tomorrow.toISOString().split('T')[0];
        const nights = 1;
        filtered = [
          {
            id: 'virtual',
            name: searchName,
            location: searchName,
            rating: 4.5,
            price: randomPrice * 83, // Convert to INR for display
            image: `https://source.unsplash.com/600x400/?hotel,${encodeURIComponent(searchName)},${randomNum}`,
            amenities: ['wifi', 'parking', 'pool', 'restaurant'],
            description: caption,
            reviews: 0,
            available: true,
            isVirtual: true,
            checkIn,
            checkOut,
            nights,
            guests: searchParams.guests || 1,
            rooms: searchParams.rooms || 1,
            totalAmount: randomPrice * nights * (searchParams.rooms || 1) * 83 // Convert to INR for total
          }
        ];
      }
      setFilteredHotels(filtered);
      setLoading(false);
      
      if (filtered.length === 0) {
        toast.warning('No hotels found matching your criteria. Try adjusting your filters.');
      } else {
        toast.success(`Found ${filtered.length} hotels matching your criteria`);
      }
    }, 1000);
  };

  const handleBooking = (hotel) => {
    // Use hotel.checkIn/checkOut/nights/rooms if present (for imaginary hotels), otherwise fallback to searchParams
    const checkIn = hotel.checkIn || searchParams.checkIn;
    const checkOut = hotel.checkOut || searchParams.checkOut;
    const rooms = hotel.rooms || searchParams.rooms || 1;
    let nights = hotel.nights;
    if (!nights) {
      if (checkIn && checkOut) {
        nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
      } else {
        nights = 1;
      }
    }
    const totalAmount = hotel.price * nights * rooms;
    setBookingDetails({
      title: hotel.name,
      location: hotel.location,
      checkIn,
      checkOut,
      nights,
      rooms,
      guests: hotel.guests || searchParams.guests,
      pricePerNight: hotel.price,
      totalAmount: totalAmount
    });
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentResult) => {
    toast.success('Hotel booking confirmed! Check your email for details.');
    setShowPayment(false);
    setBookingDetails(null);
    // Navigate to user panel to see the booking
    window.location.href = '/user';
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
    setBookingDetails(null);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Auto-apply filters when they change
  useEffect(() => {
    if (hotels.length > 0) {
      handleSearch();
    }
  }, [filters, searchParams]);

  const handleAmenityToggle = (amenityId) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 1000],
      rating: 0,
      amenities: []
    });
    setSearchParams({
      location: '',
      checkIn: '',
      checkOut: '',
      guests: 1,
      rooms: 1
    });
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={index < Math.floor(rating) ? 'star filled' : 'star'}
      />
    ));
  };

  if (showPayment && bookingDetails) {
    return (
      <Payment
        bookingDetails={bookingDetails}
        onSuccess={handlePaymentSuccess}
        onCancel={handlePaymentCancel}
        totalAmount={bookingDetails.totalAmount}
        bookingType="Hotel"
      />
    );
  }

  return (
    <div className="hotels-page">
      {/* Navigation */}
      <Navigation currentPage="hotels" />

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Find Your Perfect Hotel</h1>
          <p>Discover amazing accommodations worldwide with our curated selection of hotels</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div className="search-container">
          <div className="search-form">
            <div className="search-group">
              <FaMapMarkerAlt className="search-icon" />
              <input
                type="text"
                placeholder="Where are you going?"
                value={searchParams.location}
                onChange={(e) => setSearchParams(prev => ({ ...prev, location: e.target.value }))}
              />
            </div>
            <div className="search-group">
              <FaCalendarAlt className="search-icon" />
              <input
                type="date"
                value={searchParams.checkIn}
                onChange={(e) => setSearchParams(prev => ({ ...prev, checkIn: e.target.value }))}
              />
            </div>
            <div className="search-group">
              <FaCalendarAlt className="search-icon" />
              <input
                type="date"
                value={searchParams.checkOut}
                onChange={(e) => setSearchParams(prev => ({ ...prev, checkOut: e.target.value }))}
              />
            </div>
            <div className="search-group">
              <FaUsers className="search-icon" />
              <select
                value={searchParams.guests}
                onChange={(e) => setSearchParams(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            <div className="search-group">
              <select
                value={searchParams.rooms}
                onChange={(e) => setSearchParams(prev => ({ ...prev, rooms: parseInt(e.target.value) }))}
              >
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            <button className="search-btn" onClick={handleSearch} disabled={loading}>
              {loading ? 'Searching...' : <><FaSearch /> Search Hotels</>}
            </button>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-content">
          <div className="filter-group">
            <label>Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}</label>
            <div className="price-slider">
              <div className="price-inputs">
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={filters.priceRange[0]}
                  onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value), filters.priceRange[1]])}
                  placeholder="Min"
                />
                <span>-</span>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={filters.priceRange[1]}
                  onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                  placeholder="Max"
                />
              </div>
              <div className="price-range-slider">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={filters.priceRange[0]}
                  onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value), filters.priceRange[1]])}
                  className="min-range"
                />
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={filters.priceRange[1]}
                  onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                  className="max-range"
                />
              </div>
            </div>
          </div>
          
          <div className="filter-group">
            <label>Minimum Rating</label>
            <div className="rating-filter">
              {[1, 2, 3, 4, 5].map(rating => (
                <button
                  key={rating}
                  className={`rating-btn ${filters.rating === rating ? 'active' : ''}`}
                  onClick={() => handleFilterChange('rating', rating)}
                >
                  {rating}+ <FaStar />
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Amenities</label>
            <div className="amenities-filter">
              {amenities.map(amenity => (
                <button
                  key={amenity.id}
                  className={`amenity-btn ${filters.amenities.includes(amenity.id) ? 'active' : ''}`}
                  onClick={() => handleAmenityToggle(amenity.id)}
                >
                  <amenity.icon />
                  {amenity.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="results-section">
        <div className="results-header">
          <h2>Available Hotels ({filteredHotels.length})</h2>
          <div className="results-actions">
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear Filters
            </button>
            <select onChange={(e) => {
              const sorted = [...filteredHotels].sort((a, b) => {
                switch(e.target.value) {
                  case 'price-low': return a.price - b.price;
                  case 'price-high': return b.price - a.price;
                  case 'rating': return b.rating - a.rating;
                  default: return 0;
                }
              });
              setFilteredHotels(sorted);
            }}>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
        <div className="results-grid">
          {filteredHotels.map((hotel) => (
            <div key={hotel.id} className="hotel-card">
              <div className="hotel-image">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  onError={e => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'; }}
                />
              </div>
              <div className="hotel-content">
                <div className="hotel-header">
                  <h3>{hotel.name}</h3>
                </div>
                <div className="hotel-details">
                  <div className="detail-item">
                    <FaMapMarkerAlt />
                    <span>{hotel.location}</span>
                  </div>
                  <div className="detail-item">
                    <FaWifi />
                    <span>Free WiFi</span>
                  </div>
                </div>
                <p className="hotel-description">{hotel.description}</p>
                <div className="hotel-footer">
                  <span className="hotel-price">₹{(hotel.price).toLocaleString('en-IN')}</span>
                  <button className="book-btn" onClick={() => handleBooking(hotel)}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHotels.length === 0 && !loading && (
          <div className="no-results">
            <h3>No hotels found</h3>
            <p>Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>TravelEase</h3>
              <p>Your trusted partner for unforgettable travel experiences.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/flights">Flights</Link></li>
                <li><Link to="/hotels">Hotels</Link></li>
                <li><Link to="/packages">Packages</Link></li>
                <li><Link to="/destinations">Destinations</Link></li>
                <li><Link to="/places">Places</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/help">Help Center</Link></li>
                <li><Link to="/terms">Terms & Conditions</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <button className="social-btn"><FaPlane /></button>
                <button className="social-btn"><FaHotel /></button>
                <button className="social-btn"><FaMapMarkedAlt /></button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 TravelEase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hotels; 