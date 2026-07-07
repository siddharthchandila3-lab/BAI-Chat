import { Link } from "react-router-dom";
function Hero() {
  return (
    <div
      style={{
        height: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
       }}
      > 
      <h1>BAI Chat</h1>

      <h2>Your Personal AI Assistant</h2>

      <p>
        Ask anything. Get instant AI-powered answers.
      </p>
       <Link to="/chat">
      <button>Start Chat</button>
      </Link>
    </div>
  );
}

export default Hero;