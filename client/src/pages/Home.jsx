import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-overlay">
        <div className="home-content">
          {/* Hero Section */}
          <div className="hero-section">
            <div className="badge">✦ Next-Gen AI</div>
            
            <h1 className="main-heading">
              Talk to Your <span className="gradient-text">Intelligent</span> AI
            </h1>

            <p className="sub-heading">
              Experience the future of conversation with voice and text.<br />
              Powerful, fast, and beautifully designed.
            </p>

            <div className="cta-buttons">
              <button 
                className="btn-primary"
                onClick={() => navigate("/chat")}
              >
                Start Chatting Now
              </button>

              <button 
                className="btn-secondary"
                onClick={() => navigate("/chat")}
              >
                Try Voice Mode
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🎤</div>
              <h3>Voice First</h3>
              <p>Speak naturally and get instant responses</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Real-time AI</h3>
              <p>Fast and intelligent conversations</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔊</div>
              <h3>Text to Speech</h3>
              <p>Listen to AI responses in natural voice</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;