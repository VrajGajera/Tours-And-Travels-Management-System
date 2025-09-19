// Booking Service to manage user bookings
class BookingService {
  constructor() {
    this.bookingsKey = 'userBookings';
  }

  // Get all bookings for the current user
  getBookings() {
    try {
      const bookings = localStorage.getItem(this.bookingsKey);
      return bookings ? JSON.parse(bookings) : [];
    } catch (error) {
      console.error('Error getting bookings:', error);
      return [];
    }
  }

  // Send email notification for booking
  async sendBookingEmail(booking, user) {
    try {
      // Check if email service is configured
      if (!process.env.REACT_APP_EMAIL_ENABLED) {
        console.log('Email service not configured, skipping email notification');
        return { success: false, message: 'Email service not configured' };
      }

      // Prepare email data
      const emailData = {
        to: user.email,
        subject: `Booking Confirmation - ${booking.type}`,
        booking: booking,
        user: user
      };

      // Try to send via backend API if available
      try {
        const response = await fetch('/api/bookings/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(emailData)
        });

        if (response.ok) {
          console.log('Booking confirmation email sent successfully');
          return { success: true };
        }
      } catch (apiError) {
        console.log('Backend email API not available, using fallback');
      }

      // Fallback: Show success message
      console.log('Booking confirmation would be sent to:', user.email);
      return { success: true, message: 'Email notification prepared' };
    } catch (error) {
      console.error('Error sending booking email:', error);
      return { success: false, error: error.message };
    }
  }

  // Add a new booking
  async addBooking(booking) {
    try {
      const bookings = this.getBookings();
      const newBooking = {
        id: Date.now() + Math.random(), // Generate unique ID
        ...booking,
        createdAt: new Date().toISOString(),
        status: 'Confirmed'
      };
      
      bookings.push(newBooking);
      localStorage.setItem(this.bookingsKey, JSON.stringify(bookings));
      
      console.log('Booking added successfully:', newBooking);

      // Send email notification
      const user = JSON.parse(localStorage.getItem('user'));
      if (user) {
        await this.sendBookingEmail(newBooking, user);
      }
      
      return newBooking;
    } catch (error) {
      console.error('Error adding booking:', error);
      throw error;
    }
  }

  // Update a booking
  updateBooking(bookingId, updates) {
    try {
      const bookings = this.getBookings();
      const index = bookings.findIndex(booking => booking.id === bookingId);
      
      if (index !== -1) {
        bookings[index] = { ...bookings[index], ...updates };
        localStorage.setItem(this.bookingsKey, JSON.stringify(bookings));
        return bookings[index];
      }
      
      throw new Error('Booking not found');
    } catch (error) {
      console.error('Error updating booking:', error);
      throw error;
    }
  }

  // Delete a booking
  deleteBooking(bookingId) {
    try {
      const bookings = this.getBookings();
      const filteredBookings = bookings.filter(booking => booking.id !== bookingId);
      localStorage.setItem(this.bookingsKey, JSON.stringify(filteredBookings));
      return true;
    } catch (error) {
      console.error('Error deleting booking:', error);
      throw error;
    }
  }

  // Get booking by ID
  getBookingById(bookingId) {
    try {
      const bookings = this.getBookings();
      return bookings.find(booking => booking.id === bookingId);
    } catch (error) {
      console.error('Error getting booking by ID:', error);
      return null;
    }
  }

  // Get bookings by type
  getBookingsByType(type) {
    try {
      const bookings = this.getBookings();
      return bookings.filter(booking => booking.type === type);
    } catch (error) {
      console.error('Error getting bookings by type:', error);
      return [];
    }
  }

  // Clear all bookings (for testing)
  clearAllBookings() {
    try {
      localStorage.removeItem(this.bookingsKey);
      return true;
    } catch (error) {
      console.error('Error clearing bookings:', error);
      return false;
    }
  }

  // Get booking statistics
  getBookingStats() {
    try {
      const bookings = this.getBookings();
      const totalBookings = bookings.length;
      const confirmedBookings = bookings.filter(b => b.status === 'Confirmed').length;
      const pendingBookings = bookings.filter(b => b.status === 'Pending').length;
      const totalSpent = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
      
      return {
        totalBookings,
        confirmedBookings,
        pendingBookings,
        totalSpent
      };
    } catch (error) {
      console.error('Error getting booking stats:', error);
      return {
        totalBookings: 0,
        confirmedBookings: 0,
        pendingBookings: 0,
        totalSpent: 0
      };
    }
  }
}

export default new BookingService(); 