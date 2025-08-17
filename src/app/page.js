
"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Trash2, Bot, User } from "lucide-react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  console.log("Chat messages:", chat);
  // Auto scroll
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chat]);

  // Send message to backend
  const handleChat = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", content: message };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      const botMsg = {
        role: "bot",
        content: data.response || "⚠️ No response from Gemini",
      };

      setChat((prev) => [...prev, botMsg]);
    } catch (error) {
      setChat((prev) => [
        ...prev,
        { role: "bot", content: "❌ Error: " + error.message },
      ]);
    }
    setLoading(false);
  };

  // Clear chat
  const clearChat = () => setChat([]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Chat Container */}
      <div className="w-full max-w-3xl flex flex-col h-screen">
        {/* Header */}
        <div className="sticky top-0 z-10 flex justify-between items-center px-6 py-4 bg-slate-950/70 backdrop-blur-md border-b border-slate-700 shadow-sm">
          <h1 className="flex items-center gap-2 text-lg font-semibold tracking-wide">
            <Bot className="w-5 h-5 text-blue-400" /> AI Chat
          </h1>
          <button
            onClick={clearChat}
            className="flex items-center gap-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 rounded-lg text-sm transition shadow"
          >
            <Trash2 className="w-4 h-4" /> Clear
          </button>
        </div>

        {/* Chat Window */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-slate-900/40 backdrop-blur-sm">
          {chat.map((msg, i) => (
            <div
              key={i}
              className={`flex items-end gap-2 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "bot" && (
                <Bot className="w-5 h-5 text-blue-400 shrink-0" />
              )}
              <div
                className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl shadow-md text-sm transition ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-slate-700 text-gray-100 rounded-bl-none"
                }`}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <User className="w-5 h-5 text-blue-300 shrink-0" />
              )}
            </div>
          ))}

          {loading && (
            <div className="flex justify-start items-center gap-2">
              <Bot className="w-5 h-5 text-blue-400" />
              <div className="flex gap-1 px-3 py-2 bg-slate-700 rounded-2xl rounded-bl-none">
                <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-150" />
                <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-300" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="sticky bottom-0 bg-slate-950/70 backdrop-blur-md border-t border-slate-700 px-4 py-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 bg-slate-800/80 text-white rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleChat()}
            />
            <button
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl shadow transition flex items-center gap-1"
              onClick={handleChat}
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
