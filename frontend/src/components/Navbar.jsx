import { Link, useNavigate } from 'react-router-dom';
import { useContext, useEffect, useState, useRef, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import logo from '../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const searchRef = useRef(null);
  const notifRef = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // 🔹 Notifications
  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    try {
      const res = await axios.get('http://localhost:5000/api/notification', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setNotifications(res.data);
    } catch (err) {
      console.error('[Navbar] fetchNotifications error', err);
    }
  }, [user]);

  useEffect(() => {
    let interval;
    fetchNotifications();
    interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const unreadCount = notifications.filter(n => Number(n.is_read) === 0).length;

  const markAsRead = async (notificationId) => {
    if (!user) return;
    try {
      await axios.put(
        `http://localhost:5000/api/notification/read/${notificationId}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, is_read: 1 } : n));
      await fetchNotifications();
    } catch (err) {
      console.error('[Navbar] Impossible de marquer la notification comme lue', err);
    }
  };

  // 🔹 Recherche associations
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }
      try {
        const res = await axios.get(`http://localhost:5000/associations/public?search=${searchQuery}`);
        setSearchResults(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSearchResults();
  }, [searchQuery]);

  // 🔹 Fermer dropdowns si clic dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="navbar-container">
      
      {/* 🔹 Logo */}
      <Link to="/" className="navbar-logo">
        <img src={logo} alt="Logo" className="navbar-logo-img" />
        <span className="navbar-logo-text">HomePage</span>
      </Link>

      {/* 🔹 Barre de recherche */}
      <div className="navbar-search-wrapper" ref={searchRef}>
        <div className="navbar-search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Rechercher une association..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSearchDropdown(true)}
            className="navbar-search-input"
          />
          {showSearchDropdown && searchResults.length > 0 && (
            <ul className="search-dropdown">
              {searchResults.map((assoc) => (
                <li
                  key={assoc.id}
                  onClick={() => {
                    navigate(`/association/${assoc.id}`);
                    setShowSearchDropdown(false);
                    setSearchQuery('');
                  }}
                  className="search-dropdown-item"
                >
                  <span className="search-result-icon">🏢</span>
                  {assoc.nom}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* 🔹 Boutons */}
      <div className="navbar-actions" ref={notifRef}>
        
        {/* 🔹 Liens publics */}
        <Link to="/associations" className="navbar-link">Associations</Link>
        <Link to="/demande" className="navbar-link">Ajouter demande</Link>
        {!user && <Link to="/login" className="navbar-btn-login">Login</Link>}

        {/* 🔹 Liens utilisateurs connectés */}
        {user && (
          <>
            {user.role === 'admin' && <Link to="/admin/dashboard" className="navbar-link">Dashboard Admin</Link>}
            {user.role === 'avocat' && <Link to="/avocat/dashboard" className="navbar-link">Dashboard Avocat</Link>}
            {user.role === 'association' && <Link to="/association/dashboard" className="navbar-link">Dashboard Association</Link>}

            {/* 🔔 Notifications */}
            <div className="navbar-notifications">
              <button 
                onClick={() => { 
                  setShowDropdown(!showDropdown); 
                  if (!showDropdown) fetchNotifications(); 
                }} 
                className="notification-btn"
              >
                🔔 
                {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
              </button>
              {showDropdown && (
                <div className="notification-dropdown">
                  <div className="notification-header">
                    <h3>Notifications</h3>
                    {unreadCount > 0 && <span className="unread-count">{unreadCount} non lues</span>}
                  </div>
                  {notifications.length === 0 && <p className="no-notifications">Aucune notification</p>}
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className={`notification-item ${Number(n.is_read) === 0 ? 'unread' : 'read'}`}
                      onClick={async () => { 
                        if (Number(n.is_read) === 0) await markAsRead(n.id); 
                      }}
                    >
                      <div className="notification-message">{n.message}</div>
                      <div className="notification-date">{new Date(n.created_at).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button onClick={handleLogout} className="navbar-btn-logout">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;