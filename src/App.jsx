import { useState } from 'react'
import './App.css'

const moves = ['rock', 'paper', 'scissors']
const symbols = { rock: '🪨', paper: '📄', scissors: '✂️' }

function decideOutcome(humanPick, botPick) {
  if (humanPick === botPick) return 'draw'

  if (
    (humanPick === 'rock' && botPick === 'scissors') ||
    (humanPick === 'paper' && botPick === 'rock') ||
    (humanPick === 'scissors' && botPick === 'paper')
  ) {
    return 'win'
  }

  return 'lose'
}

function App() {
  const [stats, setStats] = useState({ wins: 0, losses: 0, draws: 0 })
  const [latestRound, setLatestRound] = useState(null)

  function runRound(playerChoice) {
    const cpuChoice = moves[Math.floor(Math.random() * 3)]
    const roundResult = decideOutcome(playerChoice, cpuChoice)
    const scoreKey =
      roundResult === 'win' ? 'wins' : roundResult === 'lose' ? 'losses' : 'draws'

    setStats((prev) => ({ ...prev, [scoreKey]: prev[scoreKey] + 1 }))
    setLatestRound({ player: playerChoice, computer: cpuChoice, result: roundResult })
  }

  function resetGame() {
    setStats({ wins: 0, losses: 0, draws: 0 })
    setLatestRound(null)
  }

  return (
    <div className="rps-wrap">
      <h2>Rock Paper Scissors</h2>

      {moves.map((move) => (
        <button key={move} onClick={() => runRound(move)}>
          {symbols[move]} {move}
        </button>
      ))}

      {latestRound && (
        <p>
          You: {symbols[latestRound.player]} vs Computer: {symbols[latestRound.computer]} -{' '}
          {latestRound.result === 'win'
            ? 'You win!'
            : latestRound.result === 'lose'
              ? 'You lose.'
              : 'Draw.'}
        </p>
      )}

      <p>
        Wins: {stats.wins} | Losses: {stats.losses} | Draws: {stats.draws}
      </p>

      <button onClick={resetGame}>Reset</button>
    </div>
  )
}

export default App
