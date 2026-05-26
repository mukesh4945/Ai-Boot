import { useState, useCallback } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

const useSpeechToText = (options = {}) => {
  const {
    continuous = false,
    language = "en-IN",        // Default to Indian English
    maxDuration = 30000,       // 30 seconds max
  } = options;

  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);

  const {
    transcript,
    resetTranscript,
    listening, // built-in from library
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Start Listening
  const startListening = useCallback(() => {
    if (!browserSupportsSpeechRecognition) {
      setError("Your browser does not support speech recognition.");
      return;
    }

    setError(null);
    resetTranscript();

    SpeechRecognition.startListening({
      continuous,
      language,
    });

    setIsListening(true);
  }, [continuous, language, resetTranscript, browserSupportsSpeechRecognition]);

  // Stop Listening
  const stopListening = useCallback(() => {
    SpeechRecognition.stopListening();
    setIsListening(false);
  }, []);

  // Toggle Listening
  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  // Clear transcript
  const clearTranscript = useCallback(() => {
    resetTranscript();
  }, [resetTranscript]);

  return {
    transcript,
    isListening: listening || isListening, // sync with library state
    startListening,
    stopListening,
    toggleListening,
    resetTranscript: clearTranscript,
    clearTranscript,
    browserSupportsSpeechRecognition,
    error,
    // Extra useful info
    isSupported: browserSupportsSpeechRecognition,
  };
};

export default useSpeechToText;