const Results = ({ wpm, accuracy, onRestart }) => {
  return (
    <div className="results">
      <h2>Test Complete</h2>
      <p>WPM: {wpm}</p>
      <p>Accuracy: {accuracy}%</p>
      <button className="restart-btn" onClick={onRestart}>
        Restart Test
      </button>
    </div>
  );
};

export default Results;
