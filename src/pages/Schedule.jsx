import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const schedule = {
  Monday: [
    { id: 3, title: "Jujutsu Kaisen", episode: "Episode 24", time: "6:00 PM", status: "aired", image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg" },
    { id: 9, title: "Naruto", episode: "Episode 221", time: "8:00 PM", status: "aired", image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg" },
  ],
  Tuesday: [
    { id: 1, title: "Demon Slayer", episode: "Episode 45", time: "5:30 PM", status: "aired", image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg" },
    { id: 7, title: "Sword Art Online", episode: "Episode 26", time: "7:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/11/39717.jpg" },
  ],
  Wednesday: [
    { id: 2, title: "Attack on Titan", episode: "Episode 88", time: "6:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg" },
    { id: 11, title: "Hunter x Hunter", episode: "Episode 149", time: "9:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg" },
  ],
  Thursday: [
    { id: 4, title: "One Piece", episode: "Episode 1001", time: "5:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/6/73245.jpg" },
    { id: 12, title: "Steins Gate", episode: "Episode 25", time: "8:30 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/5/73199.jpg" },
  ],
  Friday: [
    { id: 5, title: "Fullmetal Alchemist: Brotherhood", episode: "Episode 65", time: "6:30 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg" },
    { id: 8, title: "Your Lie in April", episode: "Episode 23", time: "7:30 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/3/67177.jpg" },
  ],
  Saturday: [
    { id: 6, title: "Death Note", episode: "Episode 38", time: "4:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg" },
    { id: 10, title: "Spirited Away", episode: "Special Screening", time: "6:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/6/79597.jpg" },
  ],
  Sunday: [
    { id: 1, title: "Demon Slayer", episode: "Episode 46 Preview", time: "3:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg" },
    { id: 3, title: "Jujutsu Kaisen", episode: "Episode 25 Preview", time: "5:00 PM", status: "upcoming", image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg" },
  ],
};

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const todayIndex = new Date().getDay();
const todayName = days[todayIndex === 0 ? 6 : todayIndex - 1];

function Schedule() {
  const [activeDay, setActiveDay] = useState(todayName);
  const navigate = useNavigate();

  return (
    <div className="schedule-page">

      {/* HEADER */}
      <div className="schedule-header">
        <div className="schedule-glow" />
        <span className="hero-badge">📅 Weekly Schedule</span>
        <h1 className="schedule-title">Anime Release <span className="hero-highlight">Schedule</span></h1>
        <p className="schedule-sub">Never miss a new episode — updated every week</p>
      </div>

      {/* DAY TABS */}
      <div className="day-tabs">
        {days.map((day) => (
          <button
            key={day}
            className={`day-tab ${activeDay === day ? "day-tab-active" : ""} ${day === todayName ? "day-tab-today" : ""}`}
            onClick={() => setActiveDay(day)}
          >
            {day === todayName ? `${day} 📍` : day}
          </button>
        ))}
      </div>

      {/* SCHEDULE LIST */}
      <div className="schedule-list">
        {schedule[activeDay].length === 0 ? (
          <div className="no-results">
            <p>😴 No episodes scheduled for {activeDay}</p>
          </div>
        ) : (
          schedule[activeDay].map((item, i) => (
            <div
              key={i}
              className={`schedule-row ${item.status === "aired" ? "schedule-aired" : "schedule-upcoming"}`}
              onClick={() => navigate(`/watch/${item.id}`)}
            >
              {/* STATUS BADGE */}
              <div className={`schedule-status-badge ${item.status === "aired" ? "badge-aired" : "badge-upcoming"}`}>
                {item.status === "aired" ? "✓ Aired" : "⏳ Upcoming"}
              </div>

              {/* IMAGE */}
              <img src={item.image} alt={item.title} className="schedule-img" />

              {/* INFO */}
              <div className="schedule-info">
                <h3 className="schedule-anime-title">{item.title}</h3>
                <p className="schedule-episode">{item.episode}</p>
                <div className="schedule-meta">
                  <span className="schedule-time">🕐 {item.time}</span>
                  <span className="schedule-day-label">{activeDay}</span>
                </div>
              </div>

              {/* ACTION */}
              <button
                className={`schedule-action-btn ${item.status === "aired" ? "btn-watch" : "btn-notify"}`}
                onClick={(e) => { e.stopPropagation(); navigate(`/watch/${item.id}`); }}
              >
                {item.status === "aired" ? "▶ Watch Now" : "🔔 Notify Me"}
              </button>
            </div>
          ))
        )}
      </div>

      {/* LEGEND */}
      <div className="schedule-legend">
        <div className="legend-item">
          <span className="badge-aired legend-badge">✓ Aired</span>
          <span className="legend-text">Episode already released — watch now!</span>
        </div>
        <div className="legend-item">
          <span className="badge-upcoming legend-badge">⏳ Upcoming</span>
          <span className="legend-text">Episode coming soon — get notified!</span>
        </div>
      </div>

    </div>
  );
}

export default Schedule;