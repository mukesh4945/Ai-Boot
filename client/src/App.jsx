import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ChatProvider } from "./context/ChatContext";   // ← Yeh sahi hai

import Home from "./pages/Home";
import Chat from "./pages/Chat";

import "./App.css";

function App() {
  return (
    <ChatProvider>                    {/* ← Wrapper */}
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<Chat />} />
          </Routes>
        </div>
      </Router>
    </ChatProvider>
  );
}

export default App;