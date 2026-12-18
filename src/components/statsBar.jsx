import React from 'react'

const StatsBar = ({ time, wpm, accuracy}) => {
  return (
    <div>
        <span>Time: {time}s</span>
        <span>WPM: {wpm}</span>
        <span>Accuracy: {accuracy}%</span>
    </div>
  )
}

export default StatsBar
