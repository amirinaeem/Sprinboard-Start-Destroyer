import { useEffect, useRef, useState } from 'react'
import Star from './Star.jsx'

const STAR_SIZE = 36
const SPAWN_MS = 2500

/**
 * Space:
 * - Manages list of stars.
 * - Spawns a new star every 2.5s via useEffect interval (with cleanup).
 * - Places stars at random positions within viewport bounds.
 * - Destroys stars on click.
 */
export default function Space() {
  const [stars, setStars] = useState([]) // {id, x, y}
  const [spawnCount, setSpawnCount] = useState(0)
  const intervalRef = useRef(null)
  const idRef = useRef(1) // simple unique ID counter

  // Helper: random integer in [0, n]
  const rand = (n) => Math.floor(Math.random() * (n + 1))

  function randomPosition() {
    const maxX = Math.max(0, window.innerWidth - STAR_SIZE)
    const maxY = Math.max(0, window.innerHeight - 150 - STAR_SIZE) // 150px reserved header/footer
    return { x: rand(maxX), y: rand(maxY) }
  }

  function spawnStar() {
    const { x, y } = randomPosition()
    const id = idRef.current++
    setStars((prev) => [...prev, { id, x, y }])
    setSpawnCount((c) => c + 1)
  }

  function destroyStar(id) {
    setStars((prev) => prev.filter((s) => s.id !== id))
  }

  // Set up the spawning interval on mount; clean up on unmount
  useEffect(() => {
    intervalRef.current = setInterval(spawnStar, SPAWN_MS)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // mount once

  return (
    <div className="space" aria-label="Outer space for spawning stars">
      <div className="info">
        <div><strong>Stars on screen:</strong> {stars.length}</div>
        <div><strong>Total spawned:</strong> {spawnCount}</div>
        <div>Tip: Click a star to destroy it.</div>
      </div>

      {stars.map((s) => (
        <Star key={s.id} id={s.id} x={s.x} y={s.y} size={STAR_SIZE} onDestroy={destroyStar} />
      ))}
    </div>
  )
}
