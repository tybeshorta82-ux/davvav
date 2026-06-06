import { useState, useRef, useEffect } from "react";

export default function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setTime((p) => p + 1);
      }, 1000);
    }
  };

  const pause = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    pause();
    setTime(0);
  };

  useEffect(() => {
    return () => {
      console.log("Timer removed");
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div style={cardStyle}>
      <h2>Timer</h2>
      <h1>{time}s</h1>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={start}>▶️</button>
        <button onClick={pause}>⏸</button>
        <button onClick={reset}>🔄</button>
      </div>
    </div>
  );
}

const cardStyle = {
  margin: "20px auto",
  padding: "20px",
  borderRadius: "15px",
  background: "#222",
  color: "#fff",
  width: "300px",
};