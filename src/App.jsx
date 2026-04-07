import React, { useState } from 'react';

const CHOICES = [
  { id: 'rock', name: 'rock', emoji: '🪨' },
  { id: 'paper', name: 'paper', emoji: '📃' },
  { id: 'scissors', name: 'scissors', emoji: '✂️' },
];

function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [winner, setWinner] = useState(null);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);

  const getWinner = (player, computer) => {
    if (player.id === computer.id) return 'Draw';
    if (
      (player.id === 'rock' && computer.id === 'scissors') ||
      (player.id === 'paper' && computer.id === 'rock') ||
      (player.id === 'scissors' && computer.id === 'paper')
    ) {
      return 'Player Wins';
    }
    return 'Computer Wins';
  };

  const handlePlay = (choice) => {
    const computer = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    const result = getWinner(choice, computer);

    setPlayerChoice(choice);
    setComputerChoice(computer);
    setWinner(result);
    setRoundsPlayed(prev => prev + 1);

    if (result === 'Player Wins') {
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }

    setHistory(prev => [
      {
        player: `${choice.name} ${choice.emoji}`,
        computer: `${computer.name} ${computer.emoji}`,
        result: result === 'Draw' ? '(Draw)' : `(${result})`
      },
      ...prev
    ]);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setWinner(null);
    setRoundsPlayed(0);
    setStreak(0);
    setHistory([]);
  };

  return (
    <div className="game-card">
      <h1>Rock Paper Scissors</h1>
      
      <div className="choice-buttons">
        {CHOICES.map(choice => (
          <button 
            key={choice.id} 
            className="choice-btn"
            onClick={() => handlePlay(choice)}
          >
            {choice.name.charAt(0).toUpperCase() + choice.name.slice(1)} {choice.emoji}
          </button>
        ))}
      </div>

      <div className="stats">
        <p>Rounds Played: {roundsPlayed}</p>
        <p>Consecutive Wins (Streak): {streak}</p>
      </div>
      
      <div className="results">
        <p>You: {playerChoice ? `${playerChoice.name} ${playerChoice.emoji}` : ''}</p>
        <p>Computer: {computerChoice ? `${computerChoice.name} ${computerChoice.emoji}` : ''}</p>
        
        {winner && (
          <h2 className="winner-text">
            Winner: {winner}
          </h2>
        )}
      </div>

      <button onClick={resetGame} className="reset-btn">
        Reset Game
      </button>

      <div className="history">
        <h3>Move History:</h3>
        <div>
          {history.map((item, index) => (
            <p key={index} className="history-item">
              Player: {item.player}, Computer: {item.computer} {item.result}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
