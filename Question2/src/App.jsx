import { useState } from 'react'
import Timer from './Timer'

import './App.css'

export default function App() {
  const [showTimer, setShowTimer] = useState(false)

  return (
    <>
      <button style={{border:'1.5px black solid'}} onClick={() => {
        setShowTimer((pShowTimer) => !pShowTimer)
      }}>{showTimer ? "Stop Timer" : "Start Timer"}</button>
      {showTimer && <Timer/>}
    </>
  )
}

