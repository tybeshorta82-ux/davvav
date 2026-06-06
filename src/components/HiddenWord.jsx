import { useEffect, useState } from "react";

export default function HiddenWord() {
  const hiddenWord = "hello";
  const [typed, setTyped] = useState("");
  const [found, setFound] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
     
      if (e.key.length === 1) {
        setTyped((prev) => {
          const newText = (prev + e.key.toLowerCase()).slice(-50);

          if (newText.includes(hiddenWord)) {
            setFound(true);
          }

          return newText;
        });
      }
    };

    
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div
      style={{
        margin: "20px auto",
        padding: "20px",
        borderRadius: "15px",
        background: "#222",
        color: "#fff",
        width: "300px",
        textAlign: "center",
      }}
    >
      <h2>Hidden Word</h2>

      {found ? (
        <h3 style={{ color: "lime" }}>🎉 Found: {hiddenWord}</h3>
      ) : (
        <p>⌨️ აკრიფე სიტყვა...</p>
      )}
    </div>
  );
}