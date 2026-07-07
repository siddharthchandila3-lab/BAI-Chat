import type { ChatMessage } from "../types/chat";

type ChatBoxProps = {
  messages: ChatMessage[];
};

function ChatBox({ messages }: ChatBoxProps) {
  return (
    <div
      style={{
        height: "500px",
        border: "1px solid #2d3748",
        borderRadius: "12px",
        marginBottom: "20px",
        padding: "20px",
        overflowY: "auto",
        background: "#111827",
      }}
    >
      {messages.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>
          Start a conversation with BAI Chat...
        </p>
      ) : (
        messages.map((message) => (
          <div
            key={message.id}
            style={{
              display: "flex",
              justifyContent:
                message.role === "user" ? "flex-end" : "flex-start",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: "12px",
                background:
                  message.role === "user" ? "#2563eb" : "#1f2937",
                color: "white",
                whiteSpace: "pre-wrap",
              }}
            >
              <strong>
                {message.role === "user" ? "👤 You" : "🤖 BAI"}
              </strong>
              <br />
              {message.text}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ChatBox;