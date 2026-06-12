import { Link } from "react-router-dom";
import "../App.css";

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-glow" />

      <div className="notfound-content">
        <div className="notfound-code">404</div>
        <div className="notfound-emoji">😢</div>
        <h1 className="notfound-title">Page Not Found</h1>
        <p className="notfound-sub">
          Looks like this page went on a filler arc and never came back.
        </p>

        <div className="notfound-buttons">
          <Link to="/">
            <button className="btn-primary">🏠 Go Home</button>
          </Link>
          <Link to="/anime">
            <button className="btn-secondary">🎌 Browse Anime</button>
          </Link>
        </div>

        <div className="notfound-suggestions">
          <p className="notfound-suggest-title">You might be looking for:</p>
          <div className="notfound-links">
            <Link to="/trending" className="notfound-link">🔥 Trending</Link>
            <Link to="/schedule" className="notfound-link">📅 Schedule</Link>
            <Link to="/premium" className="notfound-link">💎 Premium</Link>
            <Link to="/login" className="notfound-link">🔑 Login</Link>
          </div>
        </div>
      </div>

    </div>
  );
}

export default NotFound;