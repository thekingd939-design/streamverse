import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getTopAnime, getImage, getGenre } from "../services/api";
import "../App.css";

function Trending() {
  const navigate = useNavigate();
  const [trendingAnime, setTrendingAnime] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTopAnime(20)
      .then(setTrendingAnime)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="trending-page">
      <div className="trending-page-header">
        <div className="trending-page-glow" />
        <span className="hero-badge">📈 Updated Daily</span>
        <h1 className="trending-page-title">🔥 Trending Anime</h1>
        <p className="trending-page-sub">The highest rated anime right now</p>
      </div>

      <div className="trending-list">
        {loading ? (
          Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="skeleton skeleton-row" />
          ))
        ) : (
          trendingAnime.map((anime, index) => (
            <div
              key={anime.mal_id}
              className="trending-row"
              onClick={() => navigate(`/watch/${anime.mal_id}`)}
            >
              <div className={`trending-rank ${index < 3 ? "top-rank" : ""}`}>
                {index < 3 ? ["🥇", "🥈", "🥉"][index] : `#${index + 1}`}
              </div>
              <img src={getImage(anime)} alt={anime.title} className="trending-img" loading="lazy" />
              <div className="trending-info">
                <h3 className="trending-title">{anime.title}</h3>
                <div className="trending-meta">
                  <span className="card-genre">{getGenre(anime)}</span>
                  <span className="watch-rating">⭐ {anime.score || "N/A"}</span>
                  <span className="watch-eps">{anime.episodes || "?"} eps</span>
                </div>
              </div>
              <button
                className="trending-watch-btn"
                onClick={(e) => { e.stopPropagation(); navigate(`/watch/${anime.mal_id}`); }}
              >
                ▶ Watch
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Trending;