function Features() {
  return (
    <section
      style={{
        padding: "80px 40px",
        textAlign: "center",
        background: "#111827",
        color: "white",
      }}
    >
      <h2 style={{ fontSize: "36px" }}>Why Choose BAI Chat?</h2>

      <p style={{ marginTop: "15px", color: "#d1d5db" }}>
        Powerful AI features designed to make your work easier.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "50px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1f2937",
            padding: "30px",
            width: "280px",
            borderRadius: "12px",
          }}
        >
          <h3>🤖 Smart AI Chat</h3>
          <p>Ask any question and get intelligent AI-powered answers.</p>
        </div>

        <div
          style={{
            background: "#1f2937",
            padding: "30px",
            width: "280px",
            borderRadius: "12px",
          }}
        >
          <h3>⚡ Fast Responses</h3>
          <p>Get quick and accurate responses in just seconds.</p>
        </div>

        <div
          style={{
            background: "#1f2937",
            padding: "30px",
            width: "280px",
            borderRadius: "12px",
          }}
        >
          <h3>🔍 Smart Search</h3>
          <p>Search information with AI-powered intelligence.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;