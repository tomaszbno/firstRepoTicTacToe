import { useState } from 'react'
import './App.css'
import confetti from 'canvas-confetti'

const TURNS= {
  X: '✖️',
  O: '⭕'
}


const Square = ({ children , isSelected, updateBoard, index }) => {
  const className= `square ${isSelected ? 'is-selected' : ''}`

//es llamada y llama a updateBoard cuando hay un click
  const handleClick= () => {
    updateBoard(index)
  }

  return(
    <div onClick = {handleClick} className={className}>
      { children }
    </div>
  )
}

const checkCol= (boardToCheck, index) => {
  const auxIdx = index - (Math.floor(index / 3) * 3)
  if (boardToCheck[auxIdx] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 3] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 6]){
    return boardToCheck[index]
  }else{
    return null
  }
}

const checkRow = (boardToCheck, index) => {
  const auxIdx = index - (index % 3)
  if ( boardToCheck[auxIdx] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 1] &&
    boardToCheck[auxIdx] === boardToCheck[auxIdx + 2]){
    return boardToCheck[index]
  }else{
    return null
  }
}

const checkCross = (boardToCheck) => {
  if(boardToCheck[4] === boardToCheck[0] && boardToCheck[0] === boardToCheck[8]){
    return boardToCheck[4]
  }
  if(boardToCheck[4] === boardToCheck[2] && boardToCheck[2] === boardToCheck[6]){
    return boardToCheck[4]
  }
  return null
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

      {
        winner !== null &&(
          <section className="winner">
            <div className="text">
              <h2>
                {
                  winner === false ? 'Empate' : `Ganador: ${winner}`
                }
              </h2>

              <footer>
                <button onClick ={resetGame}>Empezar de nuevo</button>
                </footer>
            </div>

          </section>
        )
      }

    </main>
    
  )
}

export default App
