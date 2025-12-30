import React, { useEffect, useRef, useState } from 'react'

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const centis = Math.floor((ms % 1000) / 10)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centis).padStart(2, '0')}`
}

export default function Timer({ running, resetKey = 0, onStop }) {
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (running) {
      // resume or start
      startRef.current = performance.now() - elapsed
      const tick = () => {
        setElapsed(performance.now() - startRef.current)
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    } else {
      // stopped
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (typeof onStop === 'function') onStop(elapsed)
    }
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  useEffect(() => {
    // reset signal
    setElapsed(0)
    // if we are starting immediately on reset, set origin so it begins at 0
    startRef.current = running ? performance.now() : 0
    // If timer is running, ensure a tick will start from 0; otherwise we just clear elapsed
  }, [resetKey, running])

  return (
    <div className="timer" aria-live="polite" title={`Elapsed ${Math.round(elapsed)} ms`}>
      {formatTime(elapsed)}
    </div>
  )
}
