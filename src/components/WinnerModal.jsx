export function WinnerModal({resetGame, winner}){
    if(winner === null) return null;

    const winnerText= winner === false ? 'Empate' : `Ganador: ${winner}`;
    return(
      <section className="winner">
        <div className="text">
          <h2>{winnerText}</h2>

          <footer>
            <button onClick ={resetGame}>Empezar de nuevo</button>
            </footer>
        </div>

      </section>
    )
    }
