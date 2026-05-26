import { useState, useCallback, useEffect } from "react";

const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [error, setError] = useState(null);
  const [voices, setVoices] = useState([]);

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const speak = useCallback((text, options = {}) => {
    if (!text || typeof text !== "string") {
      setError("Please provide valid text to speak.");
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Default options
    utterance.rate = options.rate || 1.05;
    utterance.pitch = options.pitch || 1.1;
    utterance.volume = options.volume || 0.95;

    // Voice selection
    if (options.voice) {
      utterance.voice = options.voice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
      setCurrentText(text);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentText("");
    };

    utterance.onerror = (event) => {
      setIsSpeaking(false);
      setError(`Speech error: ${event.error}`);
      console.error("TTS Error:", event);
    };

    window.speechSynthesis.speak(utterance);
    setError(null);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    setCurrentText("");
  }, []);

  const pause = useCallback(() => {
    if (isSpeaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isSpeaking]);

  const resume = useCallback(() => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, [isPaused]);

  const toggle = useCallback((text) => {
    if (isSpeaking) {
      stop();
    } else if (text) {
      speak(text);
    }
  }, [isSpeaking, speak, stop]);

  return {
    speak,
    stop,
    pause,
    resume,
    toggle,
    isSpeaking,
    isPaused,
    currentText,
    voices,
    error,
    isSupported: "speechSynthesis" in window,
  };
};

export default useTextToSpeech;