import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../App.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("light-mode");
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchValue.trim() !== "") {
      navigate(`/anime?q=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue("");
      setMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
    setUserMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav>
      <Link to="/" className="nav-logo" onClick={closeMenu}>StreamVerse</Link>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <Link to="/" onClick={closeMenu}>
          <button className={location.pathname === "/" ? "nav-btn active" : "nav-btn"}>Home</button>
        </Link>
        <Link to="/anime" onClick={closeMenu}>
          <button className={location.pathname === "/anime" ? "nav-btn active" : "nav-btn"}>Anime</button>
        </Link>
        <Link to="/trending" onClick={closeMenu}>
          <button className={location.pathname === "/trending" ? "nav-btn active" : "nav-btn"}>Trending</button>
        </Link>
        <Link to="/premium" onClick={closeMenu}>
          <button className={location.pathname === "/premium" ? "nav-btn active" : "nav-btn"}>💎 Premium</button>
        </Link>
        <Link to="/schedule" onClick={closeMenu}>
          <button className={location.pathname === "/schedule" ? "nav-btn active" : "nav-btn"}>📅 Schedule</button>
        </Link>
        <Link to="/updates" onClick={closeMenu}>
          <button className={location.pathname === "/updates" ? "nav-btn active" : "nav-btn"}>🚀 Updates</button>
        </Link>

        <div className="nav-search-wrapper">
          <input
            type="text"
            placeholder="Search anime... (Enter)"
            className="nav-search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleSearch}
          />
          {searchValue && (
            <button className="nav-search-clear" onClick={() => setSearchValue("")}>✕</button>
          )}
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        {user ? (
          <div className="user-menu-wrapper">
            <button
              className="user-avatar-btn"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
            >
              {user.photoURL ? (
              <img src={user.photoURL} alt="avatar" className="nav-avatar" referrerPolicy="no-referrer" />
              ) : (
                <div className="user-avatar-placeholder">
                  {(user.displayName || user.email || "?")[0].toUpperCase()}
                </div>
              )}
              <span className="user-display-name">
                {user.displayName || user.email?.split("@")[0]}
              </span>
            </button>
            {userMenuOpen && (
              <div className="user-dropdown">
                <div className="user-dropdown-info">
                  <p className="dropdown-name">{user.displayName || "User"}</p>
                  <p className="dropdown-email">{user.email}</p>
                </div>
                <div className="user-dropdown-divider" />
                <button className="dropdown-item" onClick={() => { navigate("/profile"); setUserMenuOpen(false); closeMenu(); }}>
                  👤 Profile
                </button>
                <button className="dropdown-item" onClick={() => { navigate("/premium"); setUserMenuOpen(false); closeMenu(); }}>
                  💎 Premium
                </button>
                <div className="user-dropdown-divider" />
                <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" onClick={closeMenu}>
            <button className="nav-btn nav-login-btn">Login</button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;