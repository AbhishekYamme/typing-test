import {useState} from 'react'
import './App.css'
import Header from './components/Header.jsx'
import StatsBar from './components/StatsBar.jsx'
import TextDisplay from './components/TextDisplay.jsx'

const text = "the quick brown fox jumps over the lazy dog"

function App() {
  const [typed, setTyped] = useState("")
  return (
    <div className="app">
      <Header />
      <StatsBar time={30} wpm={0} accuracy={0} />
      <TextDisplay text={text} typed={typed} />
      <input type="text" value={typed} maxLength={text.length} onChange={(e) => setTyped(e.target.value)} />
      <p>You Typed: {typed}</p>
    </div>
  )
}

export default App
