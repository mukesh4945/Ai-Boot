import { useState } from "react";
import "./VoicePlayer.css";

function VoicePlayer({ text }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const speak = () => {
    if (!text) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1.1;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setIsPaused(true);
  };

  const resume = () => {
    window.speechSynthesis.resume();
    setIsPaused(false);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  return (
    <div className="voice-player">
      <div className="voice-container">
        <button
          className={`voice-main-btn ${isSpeaking ? "active" : ""}`}
          onClick={isSpeaking ? (isPaused ? resume : pause) : speak}
        >
          {isSpeaking ? (isPaused ? "▶️" : "⏸️") : "🔊"}
        </button>

        {isSpeaking && (
          <button className="stop-btn" onClick={stop}>
            ⏹️
          </button>
        )}

        <div className="voice-info">
          <p className="voice-label">
            {isSpeaking 
              ? (isPaused ? "Paused" : "AI is Speaking...") 
              : "Listen to Response"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default VoicePlayer;