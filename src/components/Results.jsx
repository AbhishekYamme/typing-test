const Results = ({ wpm, accuracy }) => {
  return (
    <div className="results">
      <h2>Test Complete</h2>
      <p>WPM: {wpm}</p>
      <p>Accuracy: {accuracy}%</p>
    </div>
  );
};

export default Results;
