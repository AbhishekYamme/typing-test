import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import StatsBar from "./components/StatsBar.jsx";
import TextDisplay from "./components/TextDisplay.jsx";

const text = "the quick brown fox jumps over the lazy dog";

function App() {
  const [typed, setTyped] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);

  function handleChange(e) {
    if (!isRunning) {
      setIsRunning(true);
    }
    setTyped(e.target.value);
  }

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsRunning(false);
    }
  }, [timeLeft]);

  return (
    <div className="app">
      <Header />
      <StatsBar time={timeLeft} wpm={0} accuracy={0} />
      <TextDisplay text={text} typed={typed} />
      <input
        type="text"
        value={typed}
        maxLength={text.length}
        onChange={handleChange}
        disabled={timeLeft === 0}
      />
      <p>You Typed: {typed}</p>
      <p>Running: {String(isRunning)} </p>
    </div>
  );
}

export default App;
