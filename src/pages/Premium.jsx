import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../App.css";

const features = [
  { icon: "🚫", title: "Ad-Free Experience", desc: "Watch without any interruptions or ads", premium: true, free: false },
  { icon: "📺", title: "4K Ultra HD", desc: "Crystal clear quality on all devices", premium: true, free: false },
  { icon: "⬇️", title: "Download Episodes", desc: "Watch offline anytime anywhere", premium: true, free: false },
  { icon: "⚡", title: "Early Access", desc: "Watch new episodes before anyone else", premium: true, free: false },
  { icon: "🎬", title: "Watch Anime", desc: "Access to all anime series", premium: true, free: true },
  { icon: "🔍", title: "Search & Browse", desc: "Find any anime instantly", premium: true, free: true },
  { icon: "📋", title: "My List", desc: "Save anime to watch later", premium: true, free: true },
  { icon: "📱", title: "Mobile Access", desc: "Watch on any device", premium: true, free: true },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    color: "plan-free",
    badge: null,
    features: ["Access to all anime", "Search & Browse", "My List", "HD Quality", "Ads included"],
    cta: "Current Plan",
    ctaClass: "plan-cta-free",
  },
  {
    name: "Premium",
    price: "$4.99",
    period: "per month",
    color: "plan-premium",
    badge: "⭐ Most Popular",
    features: ["Everything in Free", "Zero ads", "Full HD + 4K", "Download episodes", "Early access", "Priority support"],
    cta: "Upgrade Now",
    ctaClass: "plan-cta-premium",
  },
  {
    name: "Annual",
    price: "$39.99",
    period: "per year",
    color: "plan-annual",
    badge: "💰 Best Value",
    features: ["Everything in Premium", "2 months free", "Family sharing (4 users)", "Exclusive content", "Beta features access"],
    cta: "Get Annual",
    ctaClass: "plan-cta-annual",
  },
];

function Premium() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handlePlanClick = (planName) => {
    if (planName === "Free") {
      navigate("/");
      return;
    }
    if (!user) {
      navigate("/login");
      return;
    }
    alert("💳 Payment system coming soon! We're working on secure Stripe checkout. Stay tuned!");
  };

  return (
    <div className="premium-page">

      {/* HEADER */}
      <div className="premium-header">
        <div className="premium-glow" />
        <span className="hero-badge">💎 StreamVerse Premium</span>
        <h1 className="premium-title">Upgrade Your <span className="hero-highlight">Anime Experience</span></h1>
        <p className="premium-sub">Go ad-free, get 4K quality, and unlock exclusive features</p>
      </div>

      {/* PRICING CARDS */}
      <div className="plans-grid">
        {plans.map((plan) => (
          <div key={plan.name} className={`plan-card ${plan.color}`}>
            {plan.badge && <div className="plan-badge">{plan.badge}</div>}
            <div className="plan-header">
              <h2 className="plan-name">{plan.name}</h2>
              <div className="plan-price">
                <span className="plan-amount">{plan.price}</span>
                <span className="plan-period">/{plan.period}</span>
              </div>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature, i) => (
                <li key={i} className="plan-feature-item">
                  <span className="plan-check">✓</span> {feature}
                </li>
              ))}
            </ul>
            <button
              className={`plan-cta ${plan.ctaClass}`}
              onClick={() => handlePlanClick(plan.name)}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* FEATURE COMPARISON */}
      <div className="feature-compare">
        <h2 className="compare-title">What's included?</h2>
        <div className="compare-table">
          <div className="compare-header-row">
            <div className="compare-feature-col">Feature</div>
            <div className="compare-col">Free</div>
            <div className="compare-col premium-col-header">Premium</div>
          </div>
          {features.map((feature, i) => (
            <div key={i} className="compare-row">
              <div className="compare-feature-col">
                <span className="compare-icon">{feature.icon}</span>
                <div>
                  <p className="compare-feature-title">{feature.title}</p>
                  <p className="compare-feature-desc">{feature.desc}</p>
                </div>
              </div>
              <div className="compare-col">
                {feature.free
                  ? <span className="compare-yes">✓</span>
                  : <span className="compare-no">✗</span>}
              </div>
              <div className="compare-col">
                {feature.premium
                  ? <span className="compare-yes">✓</span>
                  : <span className="compare-no">✗</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="premium-bottom-cta">
        <h2>Ready to go Premium?</h2>
        <p>Join thousands of anime fans enjoying ad-free streaming</p>
        <button className="btn-primary" onClick={() => handlePlanClick("Premium")}>
          🚀 Get Premium Today
        </button>
      </div>

    </div>
  );
}

export default Premium;