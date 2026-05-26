import { useState, useEffect, useRef } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import "./InputBox.css";

function InputBox({ sendMessage }) {
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef(null);

  const { transcript, resetTranscript } = useSpeechRecognition();

  // Handle transcript from voice
  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  const handleSend = () => {
    if (input.trim() === "") return;

    sendMessage(input.trim());
    setInput("");
    resetTranscript();
    SpeechRecognition.stopListening();
    setIsListening(false);
  };

  const toggleListening = () => {
    if (isListening) {
      SpeechRecognition.stopListening();
      setIsListening(false);
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true });
      setIsListening(true);
      inputRef.current?.focus();
    }
  };

  // Send on Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="input-container">
      <div className="input-wrapper">
        {/* Mic Button */}
        <button
          className={`mic-btn ${isListening ? "listening" : ""}`}
          onClick={toggleListening}
          type="button"
        >
          {isListening ? "🔴" : "🎤"}
        </button>

        {/* Input Field */}
        <input
          ref={inputRef}
          type="text"
          value={input}
          placeholder="Type a message..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="message-input"
        />

        {/* Send Button */}
        <button
          className={`send-btn ${input.trim() ? "active" : ""}`}
          onClick={handleSend}
          disabled={!input.trim()}
          type="button"
        >
          <span>Send</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {isListening && (
        <div className="listening-status">
          🎙️ Listening... Speak now
        </div>
      )}
    </div>
  );
}

export default InputBox;