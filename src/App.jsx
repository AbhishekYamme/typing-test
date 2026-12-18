import { useState } from 'react'
import './App.css'
import Header from './components/header'
import StatsBar from './components/statsBar'

function App() {
  return (
    <div>
      <Header />
      <StatsBar time={30} wpm={0} accuracy={0} />
    </div>
  )
}

export default App
