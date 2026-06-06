import { useState } from "react";
import Timer from "./components/Timer";
import HiddenWord from "./components/HiddenWord";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark ? "#111" : "#f4f4f4",
        color: dark ? "#fff" : "#111",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <button onClick={() => setDark(!dark)}>
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      <h1>🔥 React Mini App</h1>

      <HiddenWord />
      <Timer />
    </div>
  );
}