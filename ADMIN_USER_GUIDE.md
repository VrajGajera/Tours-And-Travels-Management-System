# Admin & User Panel Guide

## Quick Start

### 1. Start the Application
**Windows:**
```bash
# Double-click start-app.bat or run:
start-app.bat
```

**Linux/Mac:**
```bash
# Make executable first time:
chmod +x start-app.sh
# Then run:
./start-app.sh
```

### 2. Access the Application
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000

## Login Credentials

### Admin Account
- **Email:** john@example.com
- **Password:** password123
- **Access:** Admin Panel + User Panel

### Regular User Account
- **Email:** jane@example.com
- **Password:** password123
- **Access:** User Panel only

## Admin Panel Features

### Dashboard (`/admin`)
- **Statistics Overview:**
  - Total Users
  - Total Bookings
  - Total Revenue
  - Pending Bookings
- **Recent Activity:**
  - New user registrations
  - Recent bookings
  - System updates

### User Management (`/admin` → Users tab)
- **View All Users:**
  - User details (name, email, role)
  - Membership tier
  - Verification status
  - Registration date
- **User Actions:**
  - View user details
  - Edit user information
  - Verify/unverify users
  - Ban/unban users
  - Delete users (except self)

### Booking Management (`/admin` → Bookings tab)
- **View All Bookings:**
  - Booking details
  - User information
  - Status tracking
  - Pricing information
- **Booking Actions:**
  - View booking details
  - Approve pending bookings
  - Edit booking information
  - Cancel bookings

### System Management
- **Flight Management:** Manage flight schedules and availability
- **Hotel Management:** Manage hotel listings and rooms
- **Settings:** System configuration and preferences

## User Panel Features

### Overview (`/user`)
- **Personal Statistics:**
  - Total bookings
  - Upcoming trips
  - Visited countries
  - Loyalty points
- **Quick Actions:**
  - Book Flight
  - Book Hotel
  - Travel Package
  - Explore Destinations
- **Recent Bookings:** Latest booking history

### My Bookings (`/user` → My Bookings tab)
- **Booking List:**
  - Flight bookings
  - Hotel reservations
  - Package tours
- **Booking Actions:**
  - View booking details
  - Modify bookings
  - Cancel bookings
- **Status Tracking:**
  - Confirmed
  - Pending
  - Cancelled

### Wishlist (`/user` → Wishlist tab)
- **Saved Items:**
  - Destinations
  - Hotels
  - Travel packages
- **Actions:**
  - Book saved items
  - Remove from wishlist

### My Reviews (`/user` → My Reviews tab)
- **Review History:**
  - Destination reviews
  - Hotel reviews
  - Rating system
- **Review Management:**
  - View past reviews
  - Edit reviews

### Loyalty Program (`/user` → Loyalty Program tab)
- **Current Status:**
  - Membership tier (Bronze, Silver, Gold, Platinum)
  - Loyalty points balance
- **Benefits:**
  - Priority booking
  - Free seat selection
  - Lounge access
  - Extra baggage allowance

### Settings (`/user` → Settings tab)
- **Profile Management:**
  - Update personal information
  - Change contact details
  - Modify address
  - Update preferences

## Navigation

### Admin Navigation
- **Dashboard:** Overview and statistics
- **Users:** User management
- **Bookings:** Booking management
- **Flights:** Flight management
- **Hotels:** Hotel management
- **Settings:** System settings

### User Navigation
- **Overview:** Personal dashboard
- **My Bookings:** Booking management
- **Wishlist:** Saved items
- **My Reviews:** Review history
- **Loyalty Program:** Points and benefits
- **Settings:** Profile management

## Role-Based Access Control

### Admin Users
- ✅ Access admin panel (`/admin`)
- ✅ Access user panel (`/user`)
- ✅ Manage all users
- ✅ Manage all bookings
- ✅ View system statistics
- ✅ Access all features

### Regular Users
- ❌ Cannot access admin panel
- ✅ Access user panel (`/user`)
- ✅ Manage own bookings
- ✅ View own profile
- ✅ Access loyalty program

### Unauthenticated Users
- ❌ Cannot access admin panel
- ❌ Cannot access user panel
- ✅ Browse public pages
- ✅ View flights, hotels, packages
- ✅ Register/login

## API Endpoints

### Admin API (Protected)
```
GET    /api/admin/users          # Get all users
GET    /api/admin/users/:id      # Get specific user
PUT    /api/admin/users/:id      # Update user
DELETE /api/admin/users/:id      # Delete user
GET    /api/admin/bookings       # Get all bookings
PUT    /api/admin/bookings/:id/status  # Update booking status
GET    /api/admin/stats          # Get dashboard statistics
```

### User API (Protected)
```
GET    /api/bookings             # Get user bookings
POST   /api/bookings             # Create booking
PUT    /api/bookings/:id         # Update booking
DELETE /api/bookings/:id         # Cancel booking
```

## Security Features

- **JWT Authentication:** Secure token-based authentication
- **Role-Based Access:** Different permissions for admin and users
- **Protected Routes:** Frontend and backend route protection
- **Password Hashing:** Secure password storage with bcrypt
- **Input Validation:** Server-side validation for all inputs

## Troubleshooting

### Common Issues

1. **Cannot Access Admin Panel**
   - Ensure you're logged in with admin credentials
   - Check if user has `isAdmin: true` in localStorage
   - Clear browser cache and try again

2. **Cannot Access User Panel**
   - Ensure you're logged in
   - Check if token exists in localStorage
   - Try logging out and logging back in

3. **API Errors**
   - Check if backend server is running
   - Verify API endpoints are correct
   - Check browser console for error messages

4. **Database Issues**
   - Ensure MongoDB is running
   - Check database connection string
   - Verify sample data is loaded

### Getting Help

1. Check the browser console for error messages
2. Verify all servers are running
3. Check the README.md for setup instructions
4. Ensure all dependencies are installed

## Development Notes

- The application uses mock data for demonstration
- In production, replace mock API calls with real backend integration
- Add proper error handling and loading states
- Implement real payment processing
- Add email notifications
- Implement real-time updates 