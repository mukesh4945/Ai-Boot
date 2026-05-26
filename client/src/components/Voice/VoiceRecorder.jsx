import { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import "./VoiceRecorder.css";

function VoiceRecorder({ onTranscriptComplete }) {
  const [isRecording, setIsRecording] = useState(false);
  const [finalTranscript, setFinalTranscript] = useState("");

  const {
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setFinalTranscript(transcript);
    }
  }, [transcript]);

  const startRecording = () => {
    resetTranscript();
    setFinalTranscript("");
    SpeechRecognition.startListening({ 
      continuous: true,
      language: 'en-IN' 
    });
    setIsRecording(true);
  };

  const stopRecording = () => {
    SpeechRecognition.stopListening();
    setIsRecording(false);
    
    // Send final transcript to parent if callback exists
    if (onTranscriptComplete && transcript) {
      onTranscriptComplete(transcript);
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="voice-error">
        ❌ Your browser does not support speech recognition.
      </div>
    );
  }

  return (
    <div className="voice-recorder">
      <div className="recorder-container">
        <button
          className={`mic-btn ${isRecording ? "recording" : ""}`}
          onClick={isRecording ? stopRecording : startRecording}
        >
          {isRecording ? "⏹️" : "🎤"}
        </button>

        <div className="transcript-area">
          {isRecording && (
            <div className="recording-status">
              <div className="live-dot"></div>
              Listening...
            </div>
          )}

          <p className="transcript-text">
            {transcript || finalTranscript || "Click mic to start speaking"}
          </p>
        </div>

        {finalTranscript && !isRecording && (
          <button className="use-btn" onClick={() => onTranscriptComplete?.(finalTranscript)}>
            Use This Text
          </button>
        )}
      </div>
    </div>
  );
}

export default VoiceRecorder;