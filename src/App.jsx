import Space from './components/Space.jsx'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Star Destroyer 🌠</h1>
        <p className="muted">
          Every 2.5 seconds, a star spawns somewhere in the viewport. Click (or press <kbd>Enter</kbd>/<kbd>Space</kbd>) to destroy.
        </p>
      </header>

      <Space />

      <footer className="footer">
        Practice: <code>useEffect</code> + <code>useRef</code>
      </footer>
    </div>
  )
}
