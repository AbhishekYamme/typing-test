import './App.css'
import Header from './components/Header.jsx'
import StatsBar from './components/StatsBar.jsx'

function App() {
  return (
    <div>
      <Header />
      <StatsBar time={30} wpm={0} accuracy={0} />
    </div>
  )
}

export default App
