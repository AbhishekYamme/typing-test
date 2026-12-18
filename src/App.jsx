import './App.css'
import Header from './components/Header.jsx'
import StatsBar from './components/StatsBar.jsx'
import TextDisplay from './components/TextDisplay.jsx'

const text = "the quick brown fox jumps over the lazy dog"

function App() {
  return (
    <div className="App">
      <Header />
      <StatsBar time={30} wpm={0} accuracy={0} />
      <TextDisplay text={text} />
    </div>
  )
}

export default App
