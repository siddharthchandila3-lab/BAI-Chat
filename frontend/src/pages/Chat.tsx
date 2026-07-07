import { useState } from "react";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";
import { sendMessage } from "../services/api";
import type { ChatMessage } from "../types/chat";

function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const handleSend = async (message: string) => {
    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const data = await sendMessage(message);

      const aiMessage: ChatMessage = {
        id: Date.now() + 1,
        role: "assistant",
        text: data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: Date.now() + 2,
        role: "assistant",
        text: "Something went wrong.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <div
      style={{
        background: "#0b1120",
        minHeight: "100vh",
        color: "white",
        padding: "20px",
      }}
    >
      <h1>BAI Chat</h1>

      <ChatBox messages={messages} />

      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default Chat;