
import { useState } from "react";

export default function SignUp({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    try {
      const res = await fetch("https://gpt-backend-mitz.onrender.com/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        alert("Signup successful! Please login.");
        onBack();
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong");
    }
  };

  return (
    <div>
      <h1> Sign Up</h1>
      <input
     
        placeholder="Username"
         style={{margin:"10px"}}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <input
        type="password"
        style={{margin:"10px"}}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleSignUp}> Sign Up</button>
      <button onClick={onBack}>⬅ Back</button>
      <p>{message}</p>
    </div>
  );
}