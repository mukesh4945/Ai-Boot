import "./Message.css";

function Message({ text, sender, time, isRead }) {
  const isAI = sender === "ai" || sender === "assistant";

  const speakText = () => {
    if ('speechSynthesis' in window) {
      const speech = new SpeechSynthesisUtterance(text);
      speech.rate = 1.05;
      speech.pitch = 1.1;
      window.speechSynthesis.speak(speech);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    // Optional: You can show a toast here
    console.log("✅ Copied to clipboard");
  };

  return (
    <div className={`message ${isAI ? "ai" : "user"}`}>
      <div className="message-bubble">
        <p className="message-text">{text}</p>

        <div className="message-footer">
          {time && <span className="timestamp">{time}</span>}

          <div className="message-actions">
            {isAI && (
              <>
                <button
                  className="action-btn speak-btn"
                  onClick={speakText}
                  title="Listen"
                >
                  🔊
                </button>
                <button
                  className="action-btn copy-btn"
                  onClick={copyToClipboard}
                  title="Copy"
                >
                  📋
                </button>
              </>
            )}

            {!isAI && isRead !== undefined && (
              <span className={`read-status ${isRead ? "read" : ""}`}>
                ✓✓
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Message;