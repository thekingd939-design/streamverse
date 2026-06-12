import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getAnimeById, getAnimeRecommendations,
  getAnimeCharacters, getImage, getGenre
} from "../services/api";
import "../App.css";

function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [related, setRelated] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeEpisode, setActiveEpisode] = useState(1);
  const [activeTab, setActiveTab] = useState("episodes");
  const [inMyList, setInMyList] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setShowTrailer(false);
    setActiveTab("episodes");

    const load = async () => {
      setLoading(true);
      try {
        const data = await getAnimeById(id);
        setAnime(data);
        const myList = JSON.parse(localStorage.getItem("sv_myList") || "[]");
        setInMyList(myList.some((a) => a.mal_id === data.mal_id));

        setTimeout(async () => {
          try { setRelated(await getAnimeRecommendations(id)); } catch {}
        }, 700);

        setTimeout(async () => {
          try { setCharacters(await getAnimeCharacters(id)); } catch {}
        }, 1400);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const toggleMyList = () => {
    const myList = JSON.parse(localStorage.getItem("sv_myList") || "[]");
    if (inMyList) {
      const updated = myList.filter((a) => a.mal_id !== anime.mal_id);
      localStorage.setItem("sv_myList", JSON.stringify(updated));
      setInMyList(false);
    } else {
      myList.push({
        mal_id: anime.mal_id,
        title: anime.title,
        images: anime.images,
        genres: anime.genres,
        score: anime.score,
      });
      localStorage.setItem("sv_myList", JSON.stringify(myList));
      setInMyList(true);
    }
  };

  if (loading) {
    return (
      <div className="watch-page">
        <div className="watch-loading-wrapper">
          <div className="skeleton skeleton-player" />
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text short" />
        </div>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="watch-not-found">
        <h2>😢 Anime not found</h2>
        <p>The anime you're looking for doesn't exist.</p>
        <Link to="/anime"><button className="btn-primary">Browse Anime</button></Link>
      </div>
    );
  }

  const image = getImage(anime);
  const genre = getGenre(anime);
  const episodeCount = Math.min(anime.episodes || 12, 12);
  const episodeList = Array.from({ length: episodeCount }, (_, i) => i + 1);
  const handleEpisodeClick = (ep) => {
    setActiveEpisode(ep);
    const history = JSON.parse(localStorage.getItem("sv_history") || "[]");
    const newEntry = {
      mal_id: anime.mal_id,
      title: anime.title,
      images: anime.images,
      episode: ep,
      progress: 65,
      watchedAt: new Date().toISOString(),
    };
    const filtered = history.filter(h => h.mal_id !== anime.mal_id);
    filtered.unshift(newEntry);
    localStorage.setItem("sv_history", JSON.stringify(filtered.slice(0, 10)));
  };
  const trailerUrl = anime.trailer?.embed_url
    ? `${anime.trailer.embed_url}?rel=0&modestbranding=1`
    : null;

  return (
    <div className="watch-page">

      {/* BACK */}
      <div className="watch-back">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <span className="watch-breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link> /
          <Link to="/anime" className="breadcrumb-link"> Anime</Link> /
          <span> {anime.title}</span>
        </span>
      </div>

      {/* PLAYER */}
      <div className="watch-player-wrapper">
        {trailerUrl && showTrailer ? (
          <iframe
            src={trailerUrl}
            title={`${anime.title} Trailer`}
            className="watch-iframe"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : (
          <div className="watch-player">
            <div className="player-bg" style={{ backgroundImage: `url(${image})` }} />
            <div className="player-overlay" />
            <div className="player-placeholder">
              {trailerUrl ? (
                <button className="player-play-btn" onClick={() => setShowTrailer(true)}>
                  <span className="player-play-icon">▶</span>
                  <span className="player-play-text">Watch Trailer</span>
                </button>
              ) : (
                <div className="player-play-icon">▶</div>
              )}
              <p className="player-label">{anime.title}</p>
              <p className="player-sublabel">
                {trailerUrl ? "Click to play official trailer" : "Full episode coming soon"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="watch-content">
        <div className="watch-main">
          <h1 className="watch-title">{anime.title}</h1>
          {anime.title_english && anime.title_english !== anime.title && (
            <p className="watch-title-english">{anime.title_english}</p>
          )}

          <div className="watch-meta-row">
            <span className="card-genre">{genre}</span>
            <span className="watch-rating">⭐ {anime.score || "N/A"}</span>
            <span className="watch-eps">{anime.episodes || "?"} Episodes</span>
            {anime.status && <span className="watch-status-badge">{anime.status}</span>}
            {anime.year && <span className="watch-year">📅 {anime.year}</span>}
            {anime.rank && <span className="watch-rank">🏆 Rank #{anime.rank}</span>}
          </div>

          <p className="watch-description">{anime.synopsis}</p>

          {/* TABS */}
          <div className="watch-tabs">
            {["episodes", "characters", "details"].map((tab) => (
              <button
                key={tab}
                className={`watch-tab ${activeTab === tab ? "watch-tab-active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "episodes" ? "📋 Episodes"
                  : tab === "characters" ? "👥 Characters"
                  : "ℹ️ Details"}
              </button>
            ))}
          </div>

          {/* EPISODES TAB */}
          {activeTab === "episodes" && (
            <div className="episode-list">
              {episodeList.map((ep) => (
                <div
                  key={ep}
                  className={`episode-item ${activeEpisode === ep ? "episode-active" : ""}`}
                  onClick={() => handleEpisodeClick(ep)}
                >
                  <div className="episode-number">EP {ep}</div>
                  <div className="episode-info">
                    <p className="episode-title">{anime.title} — Episode {ep}</p>
                    <p className="episode-duration">⏱ 24 min</p>
                  </div>
                  <button className="episode-play-btn">
                    {activeEpisode === ep ? "▶ Playing" : "▶"}
                  </button>
                </div>
              ))}
              {(anime.episodes || 0) > 12 && (
                <p className="more-episodes">+ {anime.episodes - 12} more episodes</p>
              )}
            </div>
          )}

          {/* CHARACTERS TAB */}
          {activeTab === "characters" && (
            <div className="characters-grid">
              {characters.length === 0 ? (
                <p className="tab-loading">⏳ Loading characters...</p>
              ) : (
                characters.map((char, i) => (
                  <div key={i} className="character-card">
                    <img
                      src={char.character?.images?.jpg?.image_url}
                      alt={char.character?.name}
                      className="character-img"
                    />
                    <div className="character-info">
                      <p className="character-name">{char.character?.name}</p>
                      <p className="character-role">{char.role}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* DETAILS TAB */}
          {activeTab === "details" && (
            <div className="details-grid">
              {[
                { label: "Type", value: anime.type },
                { label: "Status", value: anime.status },
                { label: "Episodes", value: anime.episodes },
                { label: "Duration", value: anime.duration },
                { label: "Rating", value: anime.rating },
                { label: "Season", value: anime.season ? `${anime.season} ${anime.year}` : null },
                { label: "Studio", value: anime.studios?.[0]?.name },
                { label: "Score", value: anime.score ? `⭐ ${anime.score} (${anime.scored_by?.toLocaleString()} votes)` : null },
                { label: "Rank", value: anime.rank ? `#${anime.rank}` : null },
                { label: "Popularity", value: anime.popularity ? `#${anime.popularity}` : null },
              ].map((item, i) => (
                <div key={i} className="detail-item">
                  <span className="detail-label">{item.label}</span>
                  <span className="detail-value">{item.value || "N/A"}</span>
                </div>
              ))}
              {anime.genres?.length > 0 && (
                <div className="detail-item detail-item-full">
                  <span className="detail-label">Genres</span>
                  <div className="detail-genres">
                    {anime.genres.map((g, i) => (
                      <span key={i} className="card-genre">{g.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* RELATED */}
          {related.length > 0 && (
            <div className="related-section">
              <h3 className="episodes-heading">🎌 You Might Also Like</h3>
              <div className="related-grid">
                {related.map((rec, i) => (
                  <div
                    key={i}
                    className="related-card"
                    onClick={() => navigate(`/watch/${rec.entry.mal_id}`)}
                  >
                    <img
                      src={rec.entry.images?.jpg?.image_url}
                      alt={rec.entry.title}
                      className="related-img"
                    />
                    <p className="related-title">{rec.entry.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="watch-sidebar">
          <img src={image} alt={anime.title} className="watch-sidebar-img" />
          <div className="watch-sidebar-info">
            <h3 className="watch-sidebar-title">{anime.title}</h3>
            <span className="card-genre">{genre}</span>
            <div className="watch-sidebar-stats">
              <div className="sidebar-stat">
                <span className="sidebar-stat-num">⭐ {anime.score || "N/A"}</span>
                <span className="sidebar-stat-label">Rating</span>
              </div>
              <div className="sidebar-stat">
                <span className="sidebar-stat-num">{anime.episodes || "?"}</span>
                <span className="sidebar-stat-label">Episodes</span>
              </div>
              <div className="sidebar-stat">
                <span className="sidebar-stat-num">#{anime.rank || "?"}</span>
                <span className="sidebar-stat-label">Rank</span>
              </div>
            </div>
            {anime.studios?.[0] && (
              <p className="sidebar-studio">🎬 {anime.studios[0].name}</p>
            )}
            <button
              className={inMyList ? "add-list-btn in-list-btn" : "add-list-btn"}
              onClick={toggleMyList}
            >
              {inMyList ? "✓ In My List" : "＋ Add to My List"}
            </button>
            <button className="share-btn" onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Link copied to clipboard!");
            }}>
              ↗ Copy Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Watch;