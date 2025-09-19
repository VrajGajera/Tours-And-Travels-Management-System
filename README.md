# Travel Booking Application

A comprehensive travel booking platform with admin and user panels.

## Features

### User Features
- Browse flights, hotels, and travel packages
- Book travel arrangements
- User dashboard with booking management
- Profile settings and preferences
- Loyalty program with points system
- Wishlist functionality
- Review system

### Admin Features
- Complete user management system
- Booking management and approval
- System statistics and analytics
- Flight and hotel management
- Revenue tracking
- User verification and role management

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   cd server
   npm install
   ```

4. Create a `.env` file in the server directory with:
   ```
   MONGODB_URI=mongodb://localhost:27017/travel_booking
   JWT_SECRET=your-secret-key
   PORT=5000
   ```

5. Start the server:
   ```bash
   cd server
   npm start
   ```

6. Start the client:
   ```bash
   npm start
   ```

## Accessing Admin Panel

### Default Admin Account
- **Email:** john@example.com
- **Password:** password123

### Steps to Access Admin Panel:
1. Login with the admin credentials
2. Navigate to `/admin` in your browser
3. You'll have access to all admin features

## Accessing User Panel

### Default User Account
- **Email:** jane@example.com
- **Password:** password123

### Steps to Access User Panel:
1. Login with any user credentials
2. Navigate to `/user` in your browser
3. Access your personal dashboard and bookings

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Admin Routes (Protected)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/bookings` - Get all bookings
- `PUT /api/admin/bookings/:id/status` - Update booking status
- `GET /api/admin/stats` - Get dashboard statistics

### User Routes
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

## Role-Based Access Control

The application implements role-based access control:

- **Admin Users:** Can access both admin panel (`/admin`) and user panel (`/user`)
- **Regular Users:** Can only access user panel (`/user`)
- **Unauthenticated Users:** Redirected to login page

## Technologies Used

### Frontend
- React.js
- React Router
- React Icons
- CSS3 with modern styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

## Project Structure

```
trip/
├── src/
│   ├── pages/
│   │   ├── AdminPanel.js      # Admin dashboard
│   │   ├── UserPanel.js       # User dashboard
│   │   └── ...                # Other pages
│   ├── components/
│   │   ├── ProtectedRoute.js  # Role-based routing
│   │   └── ...                # Other components
│   └── ...
├── server/
│   ├── routes/
│   │   ├── admin.js           # Admin API routes
│   │   └── ...                # Other routes
│   ├── middleware/
│   │   └── adminAuth.js       # Admin authentication
│   └── ...
└── ...
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- Input validation and sanitization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
