import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const missions = [
  {
    id: "01",
    title: "NIGHT RUN",
    description: "Navigate the city before sunrise.",
    difficulty: "HARD",
    reward: 2500
  },
  {
    id: "02",
    title: "STREET KING",
    description: "Build your reputation across the city.",
    difficulty: "EXTREME",
    reward: 5000
  },
  {
    id: "03",
    title: "LAST CHANCE",
    description: "One decision could change everything.",
    difficulty: "LEGENDARY",
    reward: 10000
  }
];

const cities = [
  {
    title: "DOWNTOWN",
    text: "Lights never sleep.",
    image:
      "https://images.unsplash.com/photo-1496588152823-86ff7695e68f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "THE DOCKS",
    text: "Where the night begins.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "SUBURBS",
    text: "Every street has a story.",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80"
  }
];

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top urban-nav">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home">
          URBAN<span>LEGENDS</span>
        </a>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            {["HOME", "STORY", "MISSIONS", "CITY"].map(item => (
              <li className="nav-item" key={item}>
                <a
                  className="nav-link"
                  href={`#${item.toLowerCase()}`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onTrailer }) {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-tag">
          WELCOME TO THE STREETS
        </div>

        <h1 className="hero-title">
          URBAN
          <br />
          <span>LEGENDS</span>
        </h1>

        <p className="hero-description">
          A city of dreams. A city of danger.
          <br />
          A city where every decision changes your story.
        </p>

        <div className="hero-buttons">
          <a href="#city" className="btn btn-warning btn-lg">
            EXPLORE CITY
          </a>

          <button
            className="btn btn-outline-light btn-lg"
            onClick={onTrailer}
          >
            WATCH TRAILER
          </button>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    ["48", "MISSIONS"],
    ["72", "LOCATIONS"],
    ["31", "CHARACTERS"],
    ["100%", "FREEDOM"]
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="row">
          {stats.map(([number, label]) => (
            <div className="col-6 col-lg-3" key={label}>
              <div className="stat-card">
                <div className="stat-number">{number}</div>
                <div className="stat-label">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="section-dark">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="section-label">THE STORY</div>

            <h2 className="section-title">
              YOUR CITY.
              <br />
              YOUR RULES.
            </h2>

            <p className="section-description">
              Build your reputation from nothing.
              Meet allies, discover hidden places,
              complete dangerous missions and create
              your own path through the city.
            </p>

            <button className="btn btn-warning btn-lg">
              START YOUR STORY
            </button>
          </div>

          <div className="col-lg-6">
            <div className="story-panel">
              <div className="story-number">01</div>

              <h3>THE BEGINNING</h3>

              <p>Every legend starts somewhere.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Missions() {
  const [accepted, setAccepted] = useState([]);

  const acceptMission = mission => {
    if (!accepted.includes(mission)) {
      setAccepted([...accepted, mission]);
    }
  };

  return (
    <section id="missions" className="section-black">
      <div className="container">
        <div className="text-center section-heading">
          <div className="section-label">CHOOSE YOUR PATH</div>

          <h2 className="section-title">
            MISSIONS
          </h2>

          <p>
            Complete missions. Earn rewards. Become a legend.
          </p>
        </div>

        <div className="row g-4">
          {missions.map(mission => {
            const isAccepted = accepted.includes(mission.title);

            return (
              <div className="col-md-6 col-lg-4" key={mission.id}>
                <div
                  className={`mission-card ${
                    isAccepted ? "accepted" : ""
                  }`}
                >
                  <div className="mission-top">
                    <span>{mission.id}</span>
                    <small>{mission.difficulty}</small>
                  </div>

                  <h3>{mission.title}</h3>

                  <p>{mission.description}</p>

                  <div className="reward">
                    💰 ${mission.reward.toLocaleString()}
                  </div>

                  <button
                    className="mission-btn"
                    onClick={() => acceptMission(mission.title)}
                  >
                    {isAccepted ? "MISSION ACCEPTED ✓" : "ACCEPT MISSION"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {accepted.length > 0 && (
          <div className="mission-status">
            ACTIVE MISSIONS: {accepted.length}
          </div>
        )}
      </div>
    </section>
  );
}

function City() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="city" className="city-section">
      <div className="container">
        <div className="text-center section-heading">
          <div className="section-label">EXPLORE</div>

          <h2 className="section-title">
            THE CITY
          </h2>
        </div>

        <div className="city-grid">
          {cities.map(city => (
            <div
              className="city-card"
              key={city.title}
              style={{
                backgroundImage: `
                  linear-gradient(transparent, #000),
                  url("${city.image}")
                `
              }}
              onClick={() => setSelected(city)}
            >
              <div>
                <h3>{city.title}</h3>
                <p>{city.text}</p>

                <button className="city-explore">
                  ENTER →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="city-modal"
          onClick={() => setSelected(null)}
        >
          <div
            className="city-modal-content"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <div className="section-label">
              LOCATION DISCOVERED
            </div>

            <h2>{selected.title}</h2>

            <p>{selected.text}</p>

            <button className="btn btn-warning">
              EXPLORE LOCATION
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <h3>URBAN LEGENDS</h3>
      <p>An original open-world inspired web experience.</p>
      <small>© 2026 Urban Legends</small>
    </footer>
  );
}

function App() {
  const [showTrailer, setShowTrailer] = useState(false);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <>
      <Navbar />

      {!online && (
        <div className="offline-banner">
          CONNECTION LOST — SOME CITY FEATURES MAY BE UNAVAILABLE
        </div>
      )}

      <Hero onTrailer={() => setShowTrailer(true)} />

      <Stats />

      <Story />

      <Missions />

      <City />

      <Footer />

      {showTrailer && (
        <div
          className="trailer-modal"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="trailer-content"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setShowTrailer(false)}
            >
              ×
            </button>

            <div className="section-label">
              URBAN LEGENDS
            </div>

            <h2>OFFICIAL TRAILER</h2>

            <div className="trailer-screen">
              ▶
            </div>

            <p>
              The city is waiting.
              Your legend starts tonight.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
