import { useState } from 'react'
import './App.css'
import confetti from 'canvas-confetti'

import {Square} from './components/Square.jsx'
import { WinnerModal } from './components/WinnerModal.jsx'
import { checkCol, checkCross, checkRow } from './logic/board.jsx'

const TURNS= {
  X: '✖️',
  O: '⭕'
}

function App() {

  const [board, setBoard]= useState(() => {
    const boardFromStorage= window.localStorage.getItem('board')
    if(boardFromStorage) return JSON.parse(boardFromStorage)
    return Array(9).fill(null)
  })

  const [turn, setTurn]= useState(() => {
    const turnFromStorage= window.localStorage.getItem('turn')
    if(turnFromStorage) return turnFromStorage
    return TURNS.X
  })

  const [winner, setWinner] = useState(null)

  const checkWinner= (boardToCheck, index) => {
    const colWinner= checkCol(boardToCheck, index)
    const rowWinner= checkRow(boardToCheck, index)
    const crossWinner= boardToCheck[4] ? checkCross(boardToCheck) : null

    if(colWinner) return colWinner
    if(rowWinner) return rowWinner
    if(crossWinner) return crossWinner
    return null
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(TURNS.X)
    setWinner(null)

    window.localStorage.removeItem('board')
    window.localStorage.removeItem('turn')
  }

  //actualiza cuando detecta un click
  const updateBoard= (index) => {
    if(board[index] || winner) return //si tiene algo en la posicion o hay un ganador no actualiza la board
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)

    const newTurn= turn === TURNS.X ? TURNS.O : TURNS.X
    setTurn(newTurn)

    window.localStorage.setItem('board', JSON.stringify(newBoard))
    window.localStorage.setItem('turn', newTurn)

    const newWinner= checkWinner(newBoard, index)
    if(newWinner) {
      confetti()
      setWinner(newWinner)
    }else if(!newBoard.includes(null)) {
      setWinner(false)
    }
  }

  return (
    <main className="board">
      <h1>Tic tac toe</h1>
      <button onClick={resetGame}>Reiniciar juego</button>
      <section className="game">
        {
          board.map((_, index) =>{
            return(
              <Square key= {index} index= {index} updateBoard= {updateBoard}>
                {board[index]}
              </Square>
            )
          })
        }
      </section>
      
      <section className="turn">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>

      <WinnerModal resetGame={resetGame} winner={winner} />

    </main>
    
  )
}

export default App
