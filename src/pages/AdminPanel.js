import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPlane, FaUser, FaCalendar, FaMapMarkedAlt, FaBars, FaTimes, 
  FaSignOutAlt, FaEdit, FaTrash, FaUsers, FaChartBar, FaCog, 
  FaHotel, FaTicketAlt, FaMoneyBillWave, FaEye, FaBan, FaCheck 
} from 'react-icons/fa';
import './AdminPanel.css';

const AdminPanel = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalRevenue: 0,
    pendingBookings: 0
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate API calls
    setUsers([
      {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        isAdmin: false,
        isVerified: true,
        membershipTier: 'Gold',
        createdAt: '2024-01-15'
      },
      {
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        isAdmin: false,
        isVerified: true,
        membershipTier: 'Silver',
        createdAt: '2024-02-20'
      },
      {
        id: 3,
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@example.com',
        isAdmin: true,
        isVerified: true,
        membershipTier: 'Platinum',
        createdAt: '2024-01-01'
      }
    ]);

    setBookings([
      {
        id: 1,
        userId: 1,
        userName: 'John Doe',
        type: 'Flight',
        destination: 'Bali, Indonesia',
        date: '2024-03-15',
        status: 'Confirmed',
        price: 899,
        createdAt: '2024-02-15'
      },
      {
        id: 2,
        userId: 2,
        userName: 'Jane Smith',
        type: 'Package',
        destination: 'Santorini, Greece',
        date: '2024-04-20',
        status: 'Pending',
        price: 1299,
        createdAt: '2024-02-20'
      }
    ]);

    setStats({
      totalUsers: 156,
      totalBookings: 342,
      totalRevenue: 45678,
      pendingBookings: 23
    });
  }, []);

  const handleUserAction = (userId, action) => {
    // Handle user actions (ban, verify, etc.)
    console.log(`Action ${action} on user ${userId}`);
  };

  const handleBookingAction = (bookingId, action) => {
    // Handle booking actions (approve, cancel, etc.)
    console.log(`Action ${action} on booking ${bookingId}`);
  };

  return (
    <div className="admin-panel">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <FaPlane className="logo-icon" />
            <span>TravelEase Admin</span>
          </Link>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/admin" className="nav-link active">Admin Panel</Link>
            <Link to="/logout" className="nav-link">Logout</Link>
          </div>
          
          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </nav>

      {/* Admin Content */}
      <section className="admin-section">
        <div className="admin-container">
          {/* Sidebar */}
          <div className="admin-sidebar">
            <div className="admin-profile">
              <div className="admin-avatar">
                <FaUser />
              </div>
              <h3>Admin User</h3>
              <p>admin@example.com</p>
              <span className="admin-badge">Administrator</span>
            </div>

            <nav className="admin-nav">
              <button 
                className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                <FaChartBar /> Dashboard
              </button>
              <button 
                className={`nav-tab ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                <FaUsers /> Users
              </button>
              <button 
                className={`nav-tab ${activeTab === 'bookings' ? 'active' : ''}`}
                onClick={() => setActiveTab('bookings')}
              >
                <FaCalendar /> Bookings
              </button>
              <button 
                className={`nav-tab ${activeTab === 'flights' ? 'active' : ''}`}
                onClick={() => setActiveTab('flights')}
              >
                <FaPlane /> Flights
              </button>
              <button 
                className={`nav-tab ${activeTab === 'hotels' ? 'active' : ''}`}
                onClick={() => setActiveTab('hotels')}
              >
                <FaHotel /> Hotels
              </button>
              <button 
                className={`nav-tab ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <FaCog /> Settings
              </button>
            </nav>

            <div className="logout-section">
              <Link to="/logout" className="logout-btn">
                <FaSignOutAlt /> Logout
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="admin-main">
            {activeTab === 'dashboard' && (
              <div className="dashboard-tab">
                <h2>Admin Dashboard</h2>
                
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">
                      <FaUsers />
                    </div>
                    <div className="stat-content">
                      <h3>{stats.totalUsers}</h3>
                      <p>Total Users</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <FaCalendar />
                    </div>
                    <div className="stat-content">
                      <h3>{stats.totalBookings}</h3>
                      <p>Total Bookings</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <FaMoneyBillWave />
                    </div>
                    <div className="stat-content">
                      <h3>${stats.totalRevenue.toLocaleString()}</h3>
                      <p>Total Revenue</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <FaTicketAlt />
                    </div>
                    <div className="stat-content">
                      <h3>{stats.pendingBookings}</h3>
                      <p>Pending Bookings</p>
                    </div>
                  </div>
                </div>

                <div className="recent-activity">
                  <h3>Recent Activity</h3>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="activity-icon">
                        <FaUser />
                      </div>
                      <div className="activity-content">
                        <p>New user registered: jane.smith@example.com</p>
                        <span>2 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">
                        <FaCalendar />
                      </div>
                      <div className="activity-content">
                        <p>New booking created: Flight to Bali</p>
                        <span>4 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">
                        <FaCheck />
                      </div>
                      <div className="activity-content">
                        <p>Booking approved: Package to Santorini</p>
                        <span>6 hours ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="users-tab">
                <h2>User Management</h2>
                
                <div className="table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Tier</th>
                        <th>Joined</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.firstName} {user.lastName}</td>
                          <td>{user.email}</td>
                          <td>
                            <span className={`role-badge ${user.isAdmin ? 'admin' : 'user'}`}>
                              {user.isAdmin ? 'Admin' : 'User'}
                            </span>
                          </td>
                          <td>
                            <span className={`status-badge ${user.isVerified ? 'verified' : 'pending'}`}>
                              {user.isVerified ? 'Verified' : 'Pending'}
                            </span>
                          </td>
                          <td>{user.membershipTier}</td>
                          <td>{user.createdAt}</td>
                          <td>
                            <div className="action-buttons">
                              <button 
                                className="action-btn view"
                                onClick={() => handleUserAction(user.id, 'view')}
                              >
                                <FaEye />
                              </button>
                              <button 
                                className="action-btn edit"
                                onClick={() => handleUserAction(user.id, 'edit')}
                              >
                                <FaEdit />
                              </button>
                              {!user.isVerified && (
                                <button 
                                  className="action-btn verify"
                                  onClick={() => handleUserAction(user.id, 'verify')}
                                >
                                  <FaCheck />
                                </button>
                              )}
                              <button 
                                className="action-btn ban"
                                onClick={() => handleUserAction(user.id, 'ban')}
                              >
                                <FaBan />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="bookings-tab">
                <h2>Booking Management</h2>
                
                <div className="table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Type</th>
                        <th>Destination</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Price</th>
                        <th>Created</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.id}>
                          <td>{booking.userName}</td>
                          <td>{booking.type}</td>
                          <td>{booking.destination}</td>
                          <td>{booking.date}</td>
                          <td>
                            <span className={`status-badge ${booking.status.toLowerCase()}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td>${booking.price}</td>
                          <td>{booking.createdAt}</td>
                          <td>
                            <div className="action-buttons">
                              <button 
                                className="action-btn view"
                                onClick={() => handleBookingAction(booking.id, 'view')}
                              >
                                <FaEye />
                              </button>
                              {booking.status === 'Pending' && (
                                <button 
                                  className="action-btn approve"
                                  onClick={() => handleBookingAction(booking.id, 'approve')}
                                >
                                  <FaCheck />
                                </button>
                              )}
                              <button 
                                className="action-btn edit"
                                onClick={() => handleBookingAction(booking.id, 'edit')}
                              >
                                <FaEdit />
                              </button>
                              <button 
                                className="action-btn cancel"
                                onClick={() => handleBookingAction(booking.id, 'cancel')}
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'flights' && (
              <div className="flights-tab">
                <h2>Flight Management</h2>
                <p>Flight management interface will be implemented here.</p>
              </div>
            )}

            {activeTab === 'hotels' && (
              <div className="hotels-tab">
                <h2>Hotel Management</h2>
                <p>Hotel management interface will be implemented here.</p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="settings-tab">
                <h2>System Settings</h2>
                <p>System settings interface will be implemented here.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminPanel; 