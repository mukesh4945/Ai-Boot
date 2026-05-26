import Message from "./Message";
import "./ChatBox.css";

function ChatBox({ messages }) {
  return (
    <div className="chat-box">
      {messages.map((msg, index) => (
        <Message
          key={msg.id || index}           // Better key (id recommended)
          text={msg.text}
          sender={msg.sender}
          time={msg.time}
          isRead={msg.isRead}
        />
      ))}

      {/* Auto scroll to bottom helper (optional but recommended) */}
      <div className="chat-end" />
    </div>
  );
}

export default ChatBox;