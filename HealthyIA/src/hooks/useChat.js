import { useState } from "react";

export default function useChat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const addMessage = (msg) => {
    setMessages((prev) => [...prev, msg]);
  };

  const botReply = async (text, delay = 1000) => {
    setLoading(true);
    setTimeout(() => {
      addMessage({ from: "bot", text });
      setLoading(false);
    }, delay);
  };

  return { messages, addMessage, botReply, loading };
}