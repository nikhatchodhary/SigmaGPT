// src/pages/SignIn.jsx
import { useContext } from "react";
import { useState } from "react";
import { MyContext } from "../MyContext";

export default function SignIn({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const {setIsLoggedIn}=useContext(MyContext);

  const handleSignIn = async () => {
    try {
      const res = await fetch("https://gpt-backend-mitz.onrender.com/api/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("username", data.username);
        setUsername(data.username);
        setIsLoggedIn(true);
        alert("Login successful!");
        onBack();
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong");
    }
  };

  return (
    <div>
      <h1> Sign In</h1>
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
      <button onClick={handleSignIn}> Sign In</button>
      <button onClick={onBack}>⬅ Back</button>
      <p>{message}</p>
    </div>
  );
}