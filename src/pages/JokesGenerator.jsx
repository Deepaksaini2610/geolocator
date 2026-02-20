import React, { useState } from "react";

const jokes = [
  { joke: "Joke number 1 😂" },
  { joke: "Joke number 2 🤣" },
  { joke: "Joke number 3 😆" },
  { joke: "Joke number 4 😜" },
  { joke: "Joke number 5 😎" },
];

const JokesGenerator = () => {
  const [jok] = useState(jokes);
  const [random, setRandom] = useState(0);

  const handleGenerate = () => {
    const ran = Math.floor(Math.random() * jok.length);
    setRandom(ran);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <h1
          style={{
            fontSize: "22px",
            marginBottom: "30px",
            color: "#333",
            minHeight: "60px",
          }}
        >
          {jok[random].joke}
        </h1>

        <button
          onClick={handleGenerate}
          style={{
            padding: "12px 20px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          Generate Joke 🎲
        </button>
      </div>
    </div>
  );
};

export default JokesGenerator;
