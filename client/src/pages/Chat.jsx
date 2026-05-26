import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "../context/ChatContext";

import Navbar from "../components/Navbar";
import ChatBox from "../components/Chat/ChatBox";
import InputBox from "../components/Chat/InputBox";

// VoicePlayer ko temporarily comment out kar diya hai
// import VoicePlayer from "../components/Chat/VoicePlayer";

import "./Chat.css";

function Chat() {
  const { 
    messages, 
    addMessage, 
    isTyping, 
    setTyping 
  } = useContext(ChatContext);

  const chatContainerRef = useRef(null);

  useEffect(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    if (!text?.trim()) return;

    addMessage(text.trim(), "user");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      const replies = [
        "That's interesting!",
        "Got it! Tell me more...",
        "I'm here to help you.",
        "How can I assist you better?"
      ];
      addMessage(replies[Math.floor(Math.random() * replies.length)], "ai");
    }, 1000);
  };

  return (
    <div className="chat-page">
      <Navbar title="AI Assistant" />

      <div className="chat-main">
        <div className="chat-container" ref={chatContainerRef}>
          <ChatBox messages={messages} />
          
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-dots">
                <span></span><span></span><span></span>
              </div>
              <p>AI is thinking...</p>
            </div>
          )}
        </div>

        {/* VoicePlayer ko abhi hide kiya hai */}
        {/* {messages.length > 0 && messages[messages.length-1].sender === "ai" && (
          <VoicePlayer text={messages[messages.length-1].text} />
        )} */}
      </div>

      <InputBox sendMessage={sendMessage} />
    </div>
  );
}

export default Chat;