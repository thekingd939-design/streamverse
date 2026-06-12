import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  getTopAnime, searchAnime, getAnimeByGenre,
  getImage, getGenre
} from "../services/api";
import "../App.css";

const GENRE_IDS = {
  Action: 1, Adventure: 2, Comedy: 4,
  Drama: 8, Fantasy: 10, Horror: 14,
  Romance: 22, Thriller: 37,
};

const genres = ["All", "Action", "Adventure", "Comedy", "Fantasy", "Romance", "Drama", "Horror", "Thriller"];

function AnimeCard({ mal_id, title, score, episodes, images, genres: animeGenres }) {
  const navigate = useNavigate();

  return (
    <div className="anime-card" onClick={() => navigate(`/watch/${mal_id}`)}>
      <div className="card-image-wrapper">
        <img src={getImage({ images })} alt={title} className="card-image" loading="lazy" />
        <span className="card-rating">⭐ {score || "N/A"}</span>
      </div>
      <div className="card-info">
        <h3 className="card-title">{title}</h3>
        <div className="card-meta">
          <span className="card-genre">{animeGenres?.[0]?.name || "Anime"}</span>
          <span className="card-episodes">{episodes || "?"} eps</span>
        </div>
        <button
          className="card-watch-btn"
          onClick={(e) => { e.stopPropagation(); navigate(`/watch/${mal_id}`); }}
        >
          ▶ Watch Now
        </button>
      </div>
    </div>
  );
}

function Anime() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeGenre, setActiveGenre] = useState("All");
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const query = searchParams.get("q");
    if (query) setSearch(query);
  }, [searchParams]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        let list;
        if (search.trim()) {
          list = await searchAnime(search.trim());
        } else if (activeGenre !== "All") {
          list = await getAnimeByGenre(GENRE_IDS[activeGenre]);
        } else {
          list = await getTopAnime(24);
        }
        setAnimeList(list);
      } catch {
        setError("Failed to load anime. Check your connection.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(load, 500);
    return () => clearTimeout(timer);
  }, [search, activeGenre]);

  const handleRandom = () => {
    if (animeList.length > 0) {
      const random = animeList[Math.floor(Math.random() * animeList.length)];
      navigate(`/watch/${random.mal_id}`);
    }
  };

  return (
    <div className="anime-page">
      <div className="anime-page-header">
        <h1 className="anime-page-title">Browse Anime</h1>
        <p className="anime-page-sub">Real data — powered by MyAnimeList 🎌</p>
      </div>

      <div className="anime-search-row">
        <input
          type="text"
          placeholder="🔍  Search any anime..."
          className="anime-search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="random-btn" onClick={handleRandom} disabled={loading}>
          🎲 Random Anime
        </button>
      </div>

      <div className="genre-filter">
        {genres.map((g) => (
          <button
            key={g}
            className={activeGenre === g ? "genre-btn active-genre" : "genre-btn"}
            onClick={() => { setActiveGenre(g); setSearch(""); }}
          >
            {g}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="anime-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="card-skeleton" />
          ))}
        </div>
      ) : error ? (
        <div className="no-results">
          <p>😢 {error}</p>
          <button className="genre-btn" onClick={() => { setSearch(""); setActiveGenre("All"); }}>
            Try Again
          </button>
        </div>
      ) : (
        <>
          <p className="results-count">
            Showing <span>{animeList.length}</span> results
            {activeGenre !== "All" && <span> in <strong>{activeGenre}</strong></span>}
            {search && <span> for "<strong>{search}</strong>"</span>}
          </p>
          {animeList.length > 0 ? (
            <div className="anime-grid">
              {animeList.map((anime) => (
                <AnimeCard key={anime.mal_id} {...anime} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>😢 No anime found</p>
              <button className="genre-btn" onClick={() => { setSearch(""); setActiveGenre("All"); }}>
                Clear
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Anime;