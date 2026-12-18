import React from "react";

const TextDisplay = ({ text, typed }) => {
  const letters = text.split("");
  return (
    <div className="text-display">
      {letters.map((letter, index) => {
        let status = "pending";
        if (index < typed.length) {
          status = letter === typed[index] ? "correct" : "incorrect";
        }

        const isCurrent = index === typed.length;

        return (
          <span key={index} className={isCurrent ? `${status}current` : status}>
            {letter}
          </span>
        );
      })}
    </div>
  );
};

export default TextDisplay;
