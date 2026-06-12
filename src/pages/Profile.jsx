import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../App.css";

function Profile() {
  const navigate = useNavigate();
  const [myList, setMyList] = useState([]);
  const [watchHistory, setWatchHistory] = useState([]);

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("sv_myList") || "[]");
    setMyList(savedList);
    const savedHistory = JSON.parse(localStorage.getItem("sv_history") || "[]");
    setWatchHistory(savedHistory);
  }, []);

  const removeFromList = (mal_id) => {
    const updated = myList.filter(a => a.mal_id !== mal_id);
    localStorage.setItem("sv_myList", JSON.stringify(updated));
    setMyList(updated);
  };

  const uniqueAnime = [...new Set(watchHistory.map(h => h.mal_id))].length;
  const totalMinutes = watchHistory.length * 24;
  const watchTimeLabel = totalMinutes >= 60 ? `${Math.floor(totalMinutes / 60)}h` : `${totalMinutes}m`;

  return (
    <div className="profile-page">

      {/* HEADER */}
      <div className="profile-header">
        <div className="profile-glow" />
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar">🧑‍💻</div>
          <div className="profile-avatar-badge">FREE</div>
        </div>
        <div className="profile-info">
          <h1 className="profile-username">AnimeWatcher123</h1>
          <p className="profile-email">user@example.com</p>
          <span className="profile-joined">Member since June 2025</span>
        </div>
        <button className="profile-edit-btn" onClick={() => navigate("/premium")}>
          ⭐ Upgrade to Premium
        </button>
      </div>

      {/* STATS */}
      <div className="profile-stats">
        <div className="profile-stat">
          <span className="profile-stat-number">{watchHistory.length}</span>
          <span className="profile-stat-label">Episodes Watched</span>
        </div>
        <div className="stat-divider" />
        <div className="profile-stat">
          <span className="profile-stat-number">{uniqueAnime}</span>
          <span className="profile-stat-label">Anime Watched</span>
        </div>
        <div className="stat-divider" />
        <div className="profile-stat">
          <span className="profile-stat-number">{myList.length}</span>
          <span className="profile-stat-label">My List</span>
        </div>
        <div className="stat-divider" />
        <div className="profile-stat">
          <span className="profile-stat-number">{watchTimeLabel || "0m"}</span>
          <span className="profile-stat-label">Watch Time</span>
        </div>
      </div>

      {/* CONTINUE WATCHING */}
      <section className="profile-section">
        <div className="section-header">
          <h2 className="section-title">⏱️ Continue Watching</h2>
        </div>
        {watchHistory.length === 0 ? (
          <div className="profile-empty">
            <p>🎬 No watch history yet</p>
            <p className="profile-empty-sub">Click an episode on any Watch page to start tracking!</p>
            <button className="btn-primary" onClick={() => navigate("/anime")}>Browse Anime</button>
          </div>
        ) : (
          <div className="continue-list">
            {watchHistory.slice(0, 5).map((item, i) => (
              <div
                key={i}
                className="continue-card"
                onClick={() => navigate(`/watch/${item.mal_id}`)}
              >
                <img
                  src={item.images?.jpg?.large_image_url || item.images?.jpg?.image_url}
                  alt={item.title}
                  className="continue-img"
                />
                <div className="continue-info">
                  <h4 className="continue-title">{item.title}</h4>
                  <p className="continue-ep">Episode {item.episode}</p>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${item.progress}%` }} />
                  </div>
                  <p className="progress-label">{item.progress}% watched</p>
                </div>
                <button
                  className="continue-btn"
                  onClick={(e) => { e.stopPropagation(); navigate(`/watch/${item.mal_id}`); }}
                >▶ Resume</button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* MY LIST */}
      <section className="profile-section">
        <div className="section-header">
          <h2 className="section-title">📌 My List</h2>
          <span className="profile-list-count">{myList.length} saved</span>
        </div>
        {myList.length === 0 ? (
          <div className="profile-empty">
            <p>📌 Your list is empty</p>
            <p className="profile-empty-sub">Hit "Add to My List" on any Watch page to save anime here!</p>
            <button className="btn-primary" onClick={() => navigate("/anime")}>Browse Anime</button>
          </div>
        ) : (
          <div className="mylist-grid">
            {myList.map((anime) => (
              <div
                key={anime.mal_id}
                className="mylist-card"
                onClick={() => navigate(`/watch/${anime.mal_id}`)}
              >
                <img
                  src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
                  alt={anime.title}
                  className="mylist-img"
                />
                <div className="mylist-info">
                  <h4>{anime.title}</h4>
                  <span className="card-genre">{anime.genres?.[0]?.name || "Anime"}</span>
                </div>
                <button
                  className="mylist-remove"
                  onClick={(e) => { e.stopPropagation(); removeFromList(anime.mal_id); }}
                >✕</button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* LOGOUT */}
      <div className="profile-logout">
        <button className="logout-btn" onClick={() => navigate("/")}>🚪 Log Out</button>
      </div>

    </div>
  );
}

export default Profile;