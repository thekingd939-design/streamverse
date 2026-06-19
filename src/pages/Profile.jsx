import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { sendEmailVerification } from "firebase/auth";
import { useAuth } from "../context/AuthContext";
import "../App.css";

function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [myList, setMyList] = useState([]);
  const [watchHistory, setWatchHistory] = useState([]);
  const [verifySent, setVerifySent] = useState(false);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    setMyList(JSON.parse(localStorage.getItem("sv_myList") || "[]"));
    setWatchHistory(JSON.parse(localStorage.getItem("sv_history") || "[]"));
  }, [user]);

  const removeFromList = (mal_id) => {
    const updated = myList.filter(a => a.mal_id !== mal_id);
    localStorage.setItem("sv_myList", JSON.stringify(updated));
    setMyList(updated);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleResendVerification = async () => {
    try {
      await sendEmailVerification(user);
      setVerifySent(true);
    } catch (err) {
      alert("Please wait a few minutes before requesting another email.");
    }
  };

  const handleCheckVerified = async () => {
    await user.reload();
    window.location.reload();
  };

  const uniqueAnime = [...new Set(watchHistory.map(h => h.mal_id))].length;
  const totalMinutes = watchHistory.length * 24;
  const watchTimeLabel = totalMinutes >= 60 ? `${Math.floor(totalMinutes / 60)}h` : `${totalMinutes}m`;

  if (!user) return null;

  return (
    <div className="profile-page">

      {/* EMAIL VERIFICATION BANNER */}
      {!user.emailVerified && (
        <div className="verify-banner">
          <div className="verify-banner-text">
            <strong>📧 Verify your email</strong>
            <p>We sent a verification link to <b>{user.email}</b>. Check your inbox and spam folder.</p>
          </div>
          <div className="verify-banner-actions">
            <button
              className="verify-resend-btn"
              onClick={handleResendVerification}
              disabled={verifySent}
            >
              {verifySent ? "✓ Sent!" : "Resend Email"}
            </button>
            <button className="verify-check-btn" onClick={handleCheckVerified}>
              I've Verified
            </button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="profile-header">
        <div className="profile-glow" />
        <div className="profile-avatar-wrapper">
          {user.photoURL ? (
            <img src={user.photoURL} alt="avatar" className="profile-avatar-img" referrerPolicy="no-referrer" />
          ) : (
            <div className="profile-avatar">
              {user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
            </div>
          )}
          <div className="profile-avatar-badge">FREE</div>
        </div>
        <div className="profile-info">
          <h1 className="profile-username">{user.displayName || "Anime Fan"}</h1>
          <p className="profile-email">{user.email}</p>
          <span className="profile-joined">
            Member since {user.metadata?.creationTime
              ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", { month: "long", year: "numeric" })
              : "2026"}
          </span>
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
            <p className="profile-empty-sub">Click an episode on any Watch page to track it!</p>
            <button className="btn-primary" onClick={() => navigate("/anime")}>Browse Anime</button>
          </div>
        ) : (
          <div className="continue-list">
            {watchHistory.slice(0, 5).map((item, i) => (
              <div key={i} className="continue-card" onClick={() => navigate(`/watch/${item.mal_id}`)}>
                <img
                  src={item.images?.jpg?.large_image_url || item.images?.jpg?.image_url}
                  alt={item.title} className="continue-img"
                />
                <div className="continue-info">
                  <h4 className="continue-title">{item.title}</h4>
                  <p className="continue-ep">Episode {item.episode}</p>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${item.progress}%` }} />
                  </div>
                  <p className="progress-label">{item.progress}% watched</p>
                </div>
                <button className="continue-btn"
                  onClick={(e) => { e.stopPropagation(); navigate(`/watch/${item.mal_id}`); }}>
                  ▶ Resume
                </button>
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
            <p className="profile-empty-sub">Hit "Add to My List" on any Watch page!</p>
            <button className="btn-primary" onClick={() => navigate("/anime")}>Browse Anime</button>
          </div>
        ) : (
          <div className="mylist-grid">
            {myList.map((anime) => (
              <div key={anime.mal_id} className="mylist-card" onClick={() => navigate(`/watch/${anime.mal_id}`)}>
                <img
                  src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
                  alt={anime.title} className="mylist-img"
                />
                <div className="mylist-info">
                  <h4>{anime.title}</h4>
                  <span className="card-genre">{anime.genres?.[0]?.name || "Anime"}</span>
                </div>
                <button className="mylist-remove"
                  onClick={(e) => { e.stopPropagation(); removeFromList(anime.mal_id); }}>✕</button>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="profile-logout">
        <button className="logout-btn" onClick={handleLogout}>🚪 Log Out</button>
      </div>

    </div>
  );
}

export default Profile;