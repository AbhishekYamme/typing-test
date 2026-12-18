import React from "react";

const TextDisplay = ({ text }) => {
  const letters = text.split("");
  console.log(letters);
  return (
    <div className="text-display">
      {letters.map((letter, index) => (
        <span key={index}>{letter}</span>
      ))}
    </div>
  );
};

export default TextDisplay;
