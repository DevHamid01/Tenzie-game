import './App.css'

import Die from './Component/Die'
import React, { useState, useEffect } from 'react'
import Timer from './Timer'
import {nanoid} from "nanoid"
import Confetti from 'react-confetti'

const App = () => {
  const [dice, setDice] = useState(() => generateAllNewDice())
  const [timerRunning, setTimerRunning] = useState(false)
  const [resetTimerKey, setResetTimerKey] = useState(0)
  // Best time kept in memory only (not persisted across refreshes)
  const [bestMs, setBestMs] = useState(0)

  // Start timer when the app first renders and clear any persisted best time
  useEffect(() => {
    try { localStorage.removeItem('bestTime') } catch (e) { /* ignore */ }
    setBestMs(0)
    setTimerRunning(true)
  }, [])

  const gameWon = dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)
        

  useEffect(() => {
    if (gameWon) setTimerRunning(false)
  }, [gameWon])

  function handleTimerStop(ms) {
    if (!ms || ms <= 0) return
    if (!bestMs || ms < bestMs) {
      setBestMs(ms)
      // don't persist best time to localStorage so it resets on refresh
      // reset timer display back to zero and stop it
      setResetTimerKey(k => k + 1)
      setTimerRunning(false)
    }
  }

    function generateAllNewDice() {
        return new Array(10)
            .fill(0)
            .map(() => ({value: Math.ceil(Math.random() * 6)
               , isHeld: false,
               id : nanoid()
              }))
    }
    function rollDice() {
      if (!gameWon) {
        setDice(oldDice => oldDice.map(die => 
        die.isHeld ?
        die :
        {...die , value : Math.ceil(Math.random() * 6)  } )
      )
      } else {
        // New Game: reset dice and restart timer
        setDice(generateAllNewDice()) 
        setResetTimerKey(k => k + 1)
        setTimerRunning(true)
      }
      
    }
    
    function hold(id){
       setDice(oldDice => oldDice.map(die => {
            return die.id === id ? {...die, isHeld : !die.isHeld} : die
       }))
        
    }
    const diceElements = dice.map((dieObj) => 
     <Die 
            key = {dieObj.id}
             value={dieObj.value} 
            isHeld = {dieObj.isHeld}
            hold = {()  => hold(dieObj.id)}
     />)
    
  return (
    <main>
      {gameWon && <Confetti />}
            <div className="header-row" style={{display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
              <h1 className='title'>Tenzie Game</h1>
              <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
                <Timer running={timerRunning} resetKey={resetTimerKey} onStop={handleTimerStop} />
                <div className="best-time">Best: {bestMs ? (new Date(Number(bestMs)).toISOString().slice(14,23)) : '--:--.--'}</div>
              </div>
            </div>
            <p className='instructions'>Roll until all dice are the same. 
            Click each die to freeze it at its current value between rolls.</p>
           <div className="dice-container">
                {diceElements}
            </div>
            <button className='roll-dice' onClick={rollDice}>
              {gameWon ? "New Game" : "Roll"}
              </button>
    </main>
  )
}

export default App