import React from 'react';
import { GameId } from '../types';
import { GAMES } from '../constants';
import GameCard from '../components/GameCard';

interface HomePageProps {
  onSelectGame: (gameId: GameId) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onSelectGame }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
        Offline Game Hub
      </h1>
      <p className="text-lg md:text-xl text-gray-400 mb-8 md:mb-12 max-w-2xl">
        A curated collection of classic and fun games you can play anytime, anywhere—even offline.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 w-full">
        {GAMES.map((game) => (
          <GameCard key={game.id} game={game} onSelectGame={onSelectGame} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
