import { useContext } from "react";
import { useEffect, useState } from "react";
import { MyContext } from "../MyContext";

export default function Settings({onBack}) {
  // Load saved theme (default = dark)
  const {theme, setTheme} = useContext(MyContext);

  // Apply theme whenever it changes
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);


  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">⚙️ Settings</h1>

      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="block w-full mb-3 px-3 py-2 rounded bg-gray-700 hover:bg-gray-600"
      >
        Toggle Theme (current: {theme})
      </button>
      <br />
      <button onClick={onBack}>⬅ Back to Chat</button>
    </div>
  );
}