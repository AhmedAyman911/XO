import { useState } from "react"
export default function GameOver({ winner, reset }) {
    return (
        <div id="game-over">
            <h2>Game over</h2>
           {winner? <p>{winner} won!</p>:<p>DRAW!</p>}
           <button onClick={reset}> Play Again! </button>
        </div>
    )
}