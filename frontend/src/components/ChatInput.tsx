import { useState } from "react";

type ChatInputProps = {
  onSend: (message: string) => void;
};

function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() === "") return;

    onSend(message);
    setMessage("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "80%",
          padding: "12px",
        }}
      />

      <button
        onClick={handleSend}
        style={{
          padding: "12px 20px",
          marginLeft: "10px",
        }}
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;