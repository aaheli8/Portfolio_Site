import { useEffect, useMemo, useState } from "react";
import "./App.css";
import myPhoto from "./assets/Procreate.png";

const portfolioData = {
  experience: {
    title: "Work Experience",
    content: (
      <>
        <div className="control-row">
          <div className="control-left">
            <div className="control-icon ">⚡️</div>
            <div>
              <div className="control-label">Software Engineer </div>
              <div style={{ fontSize: 11, opacity: 0.6 }}>2023 - Present</div>
            </div>
          </div>
          <div className="control-status">
            <a href="https://www.linkedin.com/in/aaheli-sadhukhan/">View</a>
          </div>
        </div>
        {/* <div className="control-row">
          <div className="control-left">
            <div className="control-icon blue">🖌</div>
            <div>
              <div className="control-label">Studio Alpha</div>
              <div style={{ fontSize: 11, opacity: 0.6 }}>Art Director</div>
            </div>
          </div>
          <div className="control-status">3 Yrs</div>
        </div> */}
        <div className="slider-container">
          <div className="slider-track">
            <div
              className="slider-fill"
              style={{ width: "85%", background: "var(--accent-green)" }}
            />
            <span
              className="slider-icon"
              style={{ marginLeft: 8, color: "white" }}
            >
              Debugging Skills
            </span>
          </div>
        </div>
      </>
    ),
  },
  stills: {
    title: "Skills",
    content: (
      <>
        <>
          <div className="control-row">
            <div className="control-left">
              <div className="control-icon">💻</div>
              <div className="control-label">Python, Java, C++</div>
            </div>
            <div className="control-status">On</div>
          </div>

          <div className="control-row">
            <div className="control-left">
              <div className="control-icon">💻</div>
              <div className="control-label">Javascript, SQL, MongoDB</div>
            </div>
            <div className="control-status">On</div>
          </div>

          <div className="control-row">
            <div className="control-left">
              <div className="control-icon">🧩</div>
              <div className="control-label">Django, Flask, ReactJS</div>
            </div>
            <div className="control-status">On</div>
          </div>

          <div className="control-row">
            <div className="control-left">
              <div className="control-icon">🧩</div>
              <div className="control-label">Pyspark, Pandas</div>
            </div>
            <div className="control-status">On</div>
          </div>
          <div className="control-row">
            <div className="control-left">
              <div className="control-icon">🛠</div>
              <div className="control-label">
                {" "}
                Azure Data Factory, Azure Databricks
              </div>
            </div>
            <div className="control-status">On</div>
          </div>
          <div className="control-row">
            <div className="control-left">
              <div className="control-icon">🛠</div>
              <div className="control-label"> Git, Github</div>
            </div>
            <div className="control-status">On</div>
          </div>
        </>
      </>
    ),
  },
  projects: {
    title: "Selected Projects",
    content: (
      <>
        <div className="control-row">
          <div className="control-left">
            <div className="control-icon blue">🌐</div>
            <div className="control-label">PixGenius</div>
          </div>
          <div className="control-status">
            <a href="https://github.com/aaheli8">View</a>
          </div>
        </div>
        <div className="control-row">
          <div className="control-left">
            <div className="control-icon">📱</div>
            <div className="control-label">Django Application</div>
          </div>
          <div className="control-status">
            <a href="https://github.com/aaheli8">View</a>
          </div>
        </div>
        <div className="tag-cloud">
          <span className="tag">React</span>
          <span className="tag">Django</span>
          <span className="tag">Flask</span>
          <span className="tag">Gen AI</span>
        </div>
      </>
    ),
  },
  about: {
    title: "About Me",
    content: (
      <>
        <div
          style={{
            marginBottom: 12,
            fontSize: 13,
            color: "#333",
            background: "rgba(255,255,255,0.4)",
            padding: 10,
            borderRadius: 8,
          }}
        >
          Hi, This is Aaheli. I like to explore and learn new stuffs!!
        </div>
        <div className="slider-container" style={{ marginTop: 0 }}>
          <div className="slider-track">
            <div
              className="slider-fill"
              style={{
                width: "90%",
                background: "linear-gradient(90deg, #ff9f0a, #ff3b30)",
              }}
            />
            <span
              className="slider-icon"
              style={{ marginLeft: 8, color: "white" }}
            >
              Creativity
            </span>
          </div>
        </div>
        <div className="slider-container" style={{ marginTop: 8 }}>
          <div className="slider-track">
            <div
              className="slider-fill"
              style={{ width: "75%", background: "var(--accent-blue)" }}
            />
            <span
              className="slider-icon"
              style={{ marginLeft: 8, color: "white" }}
            >
              Technical
            </span>
          </div>
        </div>
      </>
    ),
  },
  contact: {
    title: "Communication",
    content: (
      <>
        <div className="control-row" style={{ cursor: "pointer" }}>
          <div className="control-left">
            <div className="control-icon ">✉️</div>
            <div className="control-label">sadhukhanaheli@gmail.com</div>
          </div>
          <a
            className="control-status"
            href="mailto:sadhukhanaheli@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Aheli%2C"
          >
            Send
          </a>
        </div>
        {/* <div className="control-row" style={{ cursor: "pointer" }}>
          <div className="control-left">
            <div className="control-icon" style={{ background: "black", color: "white" }}>
              𝕏
            </div>
            <div className="control-label">@designer_handle</div>
          </div>
          <div className="control-status">Follow</div>
        </div> */}
      </>
    ),
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  const [windowOpen, setWindowOpen] = useState(false);
  const [clock, setClock] = useState("Mon 9:41 AM");
  const [showTerminal, setShowTerminal] = useState(false);
  

  const activeData = useMemo(
    () => (activeSection ? portfolioData[activeSection] : null),
    [activeSection],
  );

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const day = days[now.getDay()];
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      setClock(`${day} ${hours}:${minutes} ${ampm}`);
    };
    updateClock();
    const t = setInterval(updateClock, 1000);
    return () => clearInterval(t);
  }, []);

  const openWindow = (section) => {
    setActiveSection(section);
    setWindowOpen(false);
    setTimeout(() => setWindowOpen(true), 50);
  };

  return (
    <div id="screen-viewport">
      <div id="desktop-layer">
        <div className="menubar">
          <div className="menubar-left">
            {/* <span className="apple-icon">👓</span> */}
            <span>Aaheli's Portfolio</span>
            {/* <span>File</span>
            <span>View</span>
            <span>Go</span>
            <span>Window</span>
            <span>Help</span> */}
          </div>
          <div className="menubar-right">
            <span>🔋 100%</span>
            <span>Wifi</span>
            <span id="clock">{clock}</span>
          </div>
        </div>

        <div
          className="pip-window"
          style={{
            width: 200,
            height: 200,
            borderRadius: 8,
            overflow: "hidden",
          }}
          
        >
          <img
            src={myPhoto}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.8,
            }}
          />
          <div className="pip-overlay">
            <div className="pip-dot" /> Made in Procreate by Aaheli
          </div>
        </div>
        

        <div className="desktop-grid">
          <div
            className="desktop-icon"
            onClick={() => openWindow("experience")}
          >
            <div className="icon-graphic folder">💼</div>
            <span className="icon-label">Experience</span>
          </div>
          <div className="desktop-icon" onClick={() => openWindow("stills")}>
            <div
              className="icon-graphic"
              style={{
                background: "linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%)",
                color: "white",
              }}
            >
              🌐
            </div>
            <span className="icon-label">Skills</span>
          </div>
          <div className="desktop-icon" onClick={() => openWindow("projects")}>
            <div
              className="icon-graphic"
              style={{ background: "#3b3838", color: "#dff1e5" }}
            >
              _&gt;
            </div>
            <span className="icon-label">Projects</span>
          </div>
          <div className="desktop-icon" onClick={() => openWindow("about")}>
            <div className="icon-graphic file">📄</div>
            <span className="icon-label">About Me.txt</span>
          </div>
          <div className="desktop-icon" onClick={() => openWindow("contact")}>
            <div
              className="icon-graphic"
              style={{ background: "#007aff", color: "white" }}
            >
              @
            </div>
            <span className="icon-label">Contact</span>
          </div>
        </div>

        <div
          id="main-window"
          className={`window-panel ${windowOpen ? "active" : ""}`}
        >
          <div className="panel-header">
            <span id="window-title" className="panel-title">
              {activeData?.title || "System Control"}
            </span>
            {/* <div className="close-btn" onClick={() => setWindowOpen(false)}>
              ✕
            </div> */}
            <div className="window-controls">
              <button
                className="window-dot red"
                onClick={() => setWindowOpen(false)}
                aria-label="Close"
              />
            </div>
          </div>
          <div id="window-content">{activeData?.content || null}</div>
        </div>

        <div className="dock-container">
          {/* <div className="dock-item dock-1" title="Finder" />
          <div className="dock-item dock-2" title="Spotify" /> */}
          {/* <div className="dock-item dock-3" title="Photos" /> */}
          <a
            className="dock-item dock-3 spotify"
            title="Spotify"
            href="https://open.spotify.com/album/2QJmrSgbdM35R67eoGQo4j"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Spotify album"
          >
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="12" fill="#1DB954" />
              <path
                d="M6.4 9.2c3.8-1.1 7.8-.8 11.2 1"
                stroke="#0B0B0B"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M7.1 12c3.1-.8 6.3-.5 9 .8"
                stroke="#0B0B0B"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M8 14.5c2.3-.5 4.6-.3 6.5.6"
                stroke="#0B0B0B"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </a>

          <div
            className="dock-item dock-4"
            title="Terminal"
            onClick={() => setShowTerminal(true)}
          >
            &gt;_
          </div>
        </div>
        {showTerminal && (
          <div className="terminal-popup">
            <div className="terminal-header">
              <span>Terminal</span>
              <button
                className="window-dot red"
                onClick={() => setShowTerminal(false)}
                aria-label="Close terminal"
              />
            </div>
            <div className="terminal-body">
              Thank you for visiting my Portfolio Site. Have a great day!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
