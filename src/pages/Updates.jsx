import "../App.css";

const updates = [
  {
    version: "v1.3.0",
    date: "June 2025",
    tag: "Latest",
    tagColor: "tag-latest",
    title: "Schedule Page + Mobile Fixes",
    changes: [
      { type: "new", text: "Added weekly anime release schedule page" },
      { type: "new", text: "Added hamburger menu for mobile devices" },
      { type: "improved", text: "Search now works from the navbar on all pages" },
      { type: "improved", text: "Dark/Light mode now covers all pages" },
      { type: "fixed", text: "Fixed anime cards not being clickable on homepage" },
    ],
  },
  {
    version: "v1.2.0",
    date: "May 2025",
    tag: "Stable",
    tagColor: "tag-stable",
    title: "Premium Page + Watch Page",
    changes: [
      { type: "new", text: "Added Premium subscription page with pricing plans" },
      { type: "new", text: "Added full Watch page with episode list" },
      { type: "new", text: "Added Random Anime button on Browse page" },
      { type: "improved", text: "Watch page now shows anime description and sidebar" },
      { type: "fixed", text: "Fixed duplicate CSS blocks in App.css" },
    ],
  },
  {
    version: "v1.1.0",
    date: "April 2025",
    tag: "Stable",
    tagColor: "tag-stable",
    title: "Profiles, Auth Pages + Dark Mode",
    changes: [
      { type: "new", text: "Added Login and Signup pages" },
      { type: "new", text: "Added Profile page with watch history and My List" },
      { type: "new", text: "Added Dark/Light mode toggle" },
      { type: "new", text: "Added Trending page with ranked anime list" },
      { type: "improved", text: "Navbar now highlights active page" },
    ],
  },
  {
    version: "v1.0.0",
    date: "March 2025",
    tag: "Launch",
    tagColor: "tag-launch",
    title: "Initial Launch 🎉",
    changes: [
      { type: "new", text: "StreamVerse website launched!" },
      { type: "new", text: "Homepage with hero section and trending cards" },
      { type: "new", text: "Anime browse page with genre filters" },
      { type: "new", text: "React Router multi-page setup" },
      { type: "new", text: "Glassmorphism dark theme UI" },
    ],
  },
];

const typeConfig = {
  new: { label: "NEW", color: "change-new" },
  improved: { label: "IMPROVED", color: "change-improved" },
  fixed: { label: "FIXED", color: "change-fixed" },
};

function Updates() {
  return (
    <div className="updates-page">

      {/* HEADER */}
      <div className="updates-header">
        <div className="updates-glow" />
        <span className="hero-badge">🚀 What's New</span>
        <h1 className="updates-title">App <span className="hero-highlight">Updates</span></h1>
        <p className="updates-sub">See everything that's been added, improved, and fixed</p>
      </div>

      {/* TIMELINE */}
      <div className="updates-timeline">
        {updates.map((update, i) => (
          <div key={i} className="update-card">

            {/* VERSION HEADER */}
            <div className="update-card-header">
              <div className="update-version-row">
                <span className="update-version">{update.version}</span>
                <span className={`update-tag ${update.tagColor}`}>{update.tag}</span>
              </div>
              <div className="update-meta">
                <span className="update-date">📅 {update.date}</span>
              </div>
              <h3 className="update-title">{update.title}</h3>
            </div>

            {/* CHANGES LIST */}
            <div className="update-changes">
              {update.changes.map((change, j) => (
                <div key={j} className="change-item">
                  <span className={`change-badge ${typeConfig[change.type].color}`}>
                    {typeConfig[change.type].label}
                  </span>
                  <span className="change-text">{change.text}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

      {/* BOTTOM NOTE */}
      <div className="updates-footer-note">
        <p>🛠️ StreamVerse is actively being developed. More features coming soon!</p>
        <p className="updates-footer-sub">Have a suggestion? We'd love to hear it.</p>
      </div>

    </div>
  );
}

export default Updates;