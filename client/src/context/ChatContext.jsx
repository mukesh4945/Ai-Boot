import { createContext, useState, useCallback } from "react";

export const ChatContext = createContext();

export function ChatProvider({ children }) {     // ← Yeh line important hai
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((text, sender = "user") => {
    const newMessage = {
      id: Date.now() + Math.random(),
      text,
      sender,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: sender === "user",
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const clearMessages = useCallback(() => setMessages([]), []);
  const setTyping = useCallback((status) => setIsTyping(status), []);

  const value = {
    messages,
    setMessages,
    addMessage,
    clearMessages,
    isTyping,
    setTyping,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}

export default ChatProvider;   // ← Default export bhi rakh sakte ho