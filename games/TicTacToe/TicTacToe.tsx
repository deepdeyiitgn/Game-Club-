import React, { useState } from 'react';
import InstructionsModal from '../../components/InstructionsModal';
import useGameStats from '../../hooks/useGameStats';
import { GameId } from '../../types';

type SquareValue = 'X' | 'O' | null;

const Square: React.FC<{ value: SquareValue; onClick: () => void }> = ({ value, onClick }) => (
  <button
    className="w-24 h-24 md:w-32 md:h-32 bg-gray-800 border-2 border-gray-700 text-6xl font-bold flex items-center justify-center transition-colors hover:bg-gray-700"
    onClick={onClick}
  >
    <span className={value === 'X' ? 'text-cyan-400' : 'text-purple-400'}>
      {value}
    </span>
  </button>
);

const TicTacToe: React.FC = () => {
  const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
  const { stats, incrementWins, incrementLosses, incrementDraws, resetStats } = useGameStats(GameId.TicTacToe);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (i: number) => {
    if (winner || board[i]) return;
    const newBoard = board.slice();
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const handleRestart = () => {
    if (winner) {
        winner === 'X' ? incrementWins() : incrementLosses();
    } else if(isDraw) {
        incrementDraws();
    }
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };
  
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a Draw!";
  } else {
    status = `Next player: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <h1 className="text-4xl font-bold mb-4 text-cyan-400">Tic Tac Toe</h1>
      <div className="text-2xl mb-4">{status}</div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {board.map((_, i) => (
          <Square key={i} value={board[i]} onClick={() => handleClick(i)} />
        ))}
      </div>
      {(winner || isDraw) && (
        <button
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-semibold transition-colors duration-200 mb-4"
          onClick={handleRestart}
        >
          Play Again
        </button>
      )}
       <div className="mt-4 flex space-x-4">
            <button onClick={() => setIsInstructionsOpen(true)} className="text-sm text-gray-400 hover:text-white">How to Play</button>
            <button onClick={resetStats} className="text-sm text-gray-400 hover:text-white">Reset Stats</button>
        </div>
        <div className="mt-2 text-sm text-gray-300">
            Wins: {stats.wins} | Losses: {stats.losses} | Draws: {stats.draws}
        </div>
        <InstructionsModal
            isOpen={isInstructionsOpen}
            onClose={() => setIsInstructionsOpen(false)}
            title="Tic Tac Toe Instructions"
            instructions={ticTacToeInstructions}
        />
    </div>
  );
};

function calculateWinner(squares: SquareValue[]) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export const ticTacToeInstructions = [
  "The game is played on a grid that's 3 squares by 3 squares.",
  "You are X, your friend (or the computer in some versions) is O. Players take turns putting their marks in empty squares.",
  "The first player to get 3 of her marks in a row (up, down, across, or diagonally) is the winner.",
  "When all 9 squares are full, the game is over. If no player has 3 marks in a row, the game ends in a tie.",
];


export default TicTacToe;
