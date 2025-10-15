import React from 'react';
import { Game, GameId } from '../types';

interface GameCardProps {
  game: Game;
  onSelectGame: (gameId: GameId) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onSelectGame }) => {
  return (
    <div
      className={`
        bg-gray-800/50 backdrop-blur-md rounded-xl p-6 flex flex-col items-center justify-between
        border border-gray-700 hover:border-cyan-500 transform hover:-translate-y-1 transition-all duration-300
        group ${game.isAvailable ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}
      `}
      onClick={() => onSelectGame(game.id)}
    >
      <div className="flex flex-col items-center text-center">
        <game.Icon className="w-16 h-16 mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
        <h3 className="text-xl font-bold text-white mb-2">{game.name}</h3>
        <p className="text-sm text-gray-400 mb-4 h-16">{game.description}</p>
      </div>
      <button
        className={`w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300
          ${game.isAvailable
            ? 'bg-purple-600 hover:bg-purple-700 text-white'
            : 'bg-gray-700 text-gray-400'
          }
        `}
      >
        {game.isAvailable ? 'Play Now' : 'Coming Soon'}
      </button>
    </div>
  );
};

export default GameCard;
