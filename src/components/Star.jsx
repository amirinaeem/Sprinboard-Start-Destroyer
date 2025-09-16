import { useEffect, useRef } from 'react'

/**
 * A focusable, clickable "star".
 * - Focuses itself on first render using useRef + useEffect.
 * - Calls onDestroy(id) on click or Enter/Space.
 */
export default function Star({ id, x, y, onDestroy, size = 36 }) {
  const ref = useRef(null)

  useEffect(() => {
    // Focus on first mount to demonstrate useRef control of DOM focus
    // (Wrapped in try/catch to avoid issues in older browsers)
    try { ref.current?.focus() } catch {}
  }, [])

  const style = {
    left: `${x}px`,
    top: `${y}px`,
    width: `${size}px`,
    height: `${size}px`
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onDestroy(id)
    }
  }

  return (
    <div
      ref={ref}
      className="star"
      style={style}
      tabIndex={0}
      role="button"
      aria-label={`Star at ${x}, ${y}. Click to destroy.`}
      onClick={() => onDestroy(id)}
      onKeyDown={handleKeyDown}
    />
  )
}
