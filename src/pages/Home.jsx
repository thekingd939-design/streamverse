import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getTopAnime, getAnimeByGenre, getImage } from "../services/api";
import ScrollReveal from "../components/ScrollReveal";
import "../App.css";

function AnimeCard({ mal_id, title, score, episodes, images, genres: animeGenres }) {
  const navigate = useNavigate();
  return (
    <div className="anime-card row-card" onClick={() => navigate(`/watch/${mal_id}`)}>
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
        >▶ Watch Now</button>
      </div>
    </div>
  );
}

function AnimeRow({ title, animeList, loading, onSeeAll }) {
  return (
    <section className="home-row">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <button className="see-all-btn" onClick={onSeeAll}>See All →</button>
      </div>
      <div className="row-scroll">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <div key={i} className="row-card-skeleton" />)
          : animeList.map(anime => <AnimeCard key={anime.mal_id} {...anime} />)
        }
      </div>
    </section>
  );
}

function FeaturedBanner({ anime, index, total, onDot }) {
  const navigate = useNavigate();
  const [inList, setInList] = useState(false);

  useEffect(() => {
    if (!anime) return;
    const myList = JSON.parse(localStorage.getItem("sv_myList") || "[]");
    setInList(myList.some(a => a.mal_id === anime.mal_id));
  }, [anime]);

  const toggleList = () => {
    if (!anime) return;
    const myList = JSON.parse(localStorage.getItem("sv_myList") || "[]");
    if (inList) {
      localStorage.setItem("sv_myList", JSON.stringify(myList.filter(a => a.mal_id !== anime.mal_id)));
      setInList(false);
    } else {
      myList.push({ mal_id: anime.mal_id, title: anime.title, images: anime.images, genres: anime.genres, score: anime.score });
      localStorage.setItem("sv_myList", JSON.stringify(myList));
      setInList(true);
    }
  };

  if (!anime) return (
    <div className="featured-banner">
      <div className="featured-bg" />
      <div className="featured-overlay" />
    </div>
  );

  const bannerBg = anime.trailer?.images?.maximum_image_url || getImage(anime);

  return (
    <section className="featured-banner">
      <div className="featured-bg" style={{ backgroundImage: `url(${bannerBg})` }} />
      <div className="featured-overlay" />
      <div className="featured-content">
        <div className="featured-meta">
          <span className="hero-badge">🎌 Featured Anime</span>
          {anime.score && <span className="featured-score">⭐ {anime.score}</span>}
          {anime.year && <span className="featured-year">📅 {anime.year}</span>}
        </div>
        <h1 className="featured-title">{anime.title}</h1>
        {anime.title_english && anime.title_english !== anime.title && (
          <p className="featured-title-en">{anime.title_english}</p>
        )}
        <p className="featured-desc">
          {anime.synopsis?.slice(0, 200)}{anime.synopsis?.length > 200 ? "..." : ""}
        </p>
        <div className="featured-genres">
          {anime.genres?.slice(0, 3).map((g, i) => (
            <span key={i} className="card-genre">{g.name}</span>
          ))}
        </div>
        <div className="featured-buttons">
          <button className="btn-primary featured-btn" onClick={() => navigate(`/watch/${anime.mal_id}`)}>
            ▶ Watch Now
          </button>
          <button
            className={`btn-secondary featured-btn ${inList ? "featured-inlist" : ""}`}
            onClick={toggleList}
          >
            {inList ? "✓ In My List" : "＋ My List"}
          </button>
        </div>
        <div className="featured-dots">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              className={`featured-dot ${i === index ? "dot-active" : ""}`}
              onClick={() => onDot(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [trending, setTrending] = useState([]);
  const [action, setAction] = useState([]);
  const [romance, setRomance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const top = await getTopAnime(20);
        setFeatured(top.slice(0, 5));
        setTrending(top.slice(0, 12));
        setTimeout(async () => {
          try { setAction((await getAnimeByGenre(1)).slice(0, 12)); } catch {}
        }, 1200);
        setTimeout(async () => {
          try { setRomance((await getAnimeByGenre(22)).slice(0, 12)); } catch {}
        }, 2400);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (featured.length === 0) return;
    const interval = setInterval(() => {
      setFeaturedIndex(i => (i + 1) % featured.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [featured]);

  return (
    <div className="home-page">

      <FeaturedBanner
        anime={featured[featuredIndex]}
        index={featuredIndex}
        total={featured.length}
        onDot={setFeaturedIndex}
      />

      <ScrollReveal>
        <section className="stats-bar">
          <div className="stat"><span className="stat-number">10,000+</span><span className="stat-label">Episodes</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-number">500+</span><span className="stat-label">Anime Series</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-number">HD</span><span className="stat-label">Quality</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-number">Free</span><span className="stat-label">To Watch</span></div>
        </section>
      </ScrollReveal>

      <div className="home-rows">
        <ScrollReveal>
          <AnimeRow title="🔥 Trending Now" animeList={trending} loading={loading} onSeeAll={() => navigate("/trending")} />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <AnimeRow title="⚔️ Top Action" animeList={action} loading={action.length === 0 && !loading} onSeeAll={() => navigate("/anime")} />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <AnimeRow title="💕 Romance" animeList={romance} loading={romance.length === 0 && !loading} onSeeAll={() => navigate("/anime")} />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <footer className="footer">
          <div className="footer-top">
            <div className="footer-brand">
              <h3>StreamVerse</h3>
              <p>Your ultimate anime streaming destination.</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Navigate</h4>
                <a href="#">Home</a>
                <a href="#">Trending</a>
                <a href="#">Browse Anime</a>
              </div>
              <div className="footer-col">
                <h4>Account</h4>
                <a href="#">Login</a>
                <a href="#">Sign Up</a>
                <a href="#">Profile</a>
              </div>
              <div className="footer-col">
                <h4>Info</h4>
                <a href="#">Premium</a>
                <a href="#">App Updates</a>
                <a href="#">Schedule</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 StreamVerse. Built with ❤️ for anime fans.</p>
          </div>
        </footer>
      </ScrollReveal>

    </div>
  );
}

export default Home;