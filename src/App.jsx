import { useState, useEffect, useRef } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import StatsBar from "./components/StatsBar.jsx";
import TextDisplay from "./components/TextDisplay.jsx";
import Results from "./components/Results.jsx";

const text = "the quick brown fox jumps over the lazy dog";

function App() {
  const [duration, setDuration] = useState(30);
  const [typed, setTyped] = useState("");
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const inputRef = useRef(null);

  function handleChange(e) {
    if (!isRunning) {
      setIsRunning(true);
    }
    setTyped(e.target.value);
  }

  function restartTest() {
    setTyped("");
    setTimeLeft(duration);
    setIsRunning(false);
  }

  function changeDuration(seconds) {
    setDuration(seconds);
    setTyped("");
    setTimeLeft(seconds);
    setIsRunning(false);
    inputRef.current?.focus();
  }

  const isFinished = timeLeft === 0 || typed.length === text.length;

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    if (isFinished) {
      setIsRunning(false);
    }
  }, [isFinished]);

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === text[i]) {
      correctChars++;
    }
  }

  const accuracy =
    typed.length === 0 ? 0 : Math.round((correctChars / typed.length) * 100);

  const secondsPassed = duration - timeLeft;
  const wpm =
    secondsPassed === 0
      ? 0
      : Math.round(correctChars / 5 / (secondsPassed / 60));

  return (
    <div className="app" onClick={() => inputRef.current?.focus()}>
      <Header />
      <div className="modes">
        {[15, 30, 60].map((seconds) => (
          <button
            className={duration === seconds ? "active" : ""}
            key={seconds}
            onClick={() => changeDuration(seconds)}
          >
            {seconds}s
          </button>
        ))}
      </div>
      <StatsBar time={timeLeft} wpm={wpm} accuracy={accuracy} />
      {isFinished ? (
        <Results wpm={wpm} accuracy={accuracy} onRestart={restartTest} />
      ) : (
        <>
          <TextDisplay text={text} typed={typed} />
          <input
            ref={inputRef}
            autoFocus
            className="hidden-input"
            type="text"
            value={typed}
            maxLength={text.length}
            onChange={handleChange}
          />
        </>
      )}
    </div>
  );
}

export default App;
