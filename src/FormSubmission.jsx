import React, { useState } from "react";

const FormSubmission = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cPassword, setCPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;

    if (!email.includes("@gmail.com")) {
      isValid = false;
      setMessage("Email must include @gmail.com");
    } else if (password.length < 8) {
      isValid = false;
      setMessage("Password must be at least 8 characters");
    } else if (password !== cPassword) {
      isValid = false;
      setMessage("Passwords do not match");
    } else {
      setMessage("Form submitted successfully 🎉");
    }

    return isValid;
  };

  const handleChange = (e) => {
    const { value, name } = e.target;
    if (name === "name") setName(value);
    else if (name === "email") setEmail(value);
    else if (name === "password") setPassword(value);
    else setCPassword(value);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "15px",
          width: "350px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#333",
          }}
        >
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Enter your name"
          name="name"
          value={name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Enter your email"
          name="email"
          value={email}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter your password"
          name="password"
          value={password}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Confirm your password"
          name="cpassword"
          value={cPassword}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
            fontSize: "16px",
          }}
          onMouseOver={(e) => (e.target.style.opacity = "0.85")}
          onMouseOut={(e) => (e.target.style.opacity = "1")}
        >
          Submit
        </button>

        {message && (
          <p
            style={{
              textAlign: "center",
              marginTop: "10px",
              color: message.includes("successfully") ? "green" : "red",
              fontWeight: "500",
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  outline: "none",
  fontSize: "14px",
  transition: "0.3s",
};

export default FormSubmission;
