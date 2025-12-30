import React from 'react'

const Die = (props) => {
    const styles  = {
        backgroundColor : props.isHeld ? "#59E391" : "white"  
    }
  return (
    <div>
        <button 
        style={styles}
        onClick={props.hold}
        >{props.value}</button>
    </div>
  )
}

export default Die