
import React, { useState, useCallback } from 'react';
import { GameId } from './types';
import HomePage from './pages/HomePage';
import Header from './components/Header';
import { GAMES } from './constants';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  const handleSelectGame = useCallback((gameId: GameId) => {
    const game = GAMES.find(g => g.id === gameId);
    if (game && game.isAvailable) {
      setActiveGame(gameId);
    } else {
      alert("This game is coming soon!");
    }
  }, []);

  const handleGoHome = useCallback(() => {
    setActiveGame(null);
  }, []);

  const ActiveGameComponent = activeGame ? GAMES.find(g => g.id === activeGame)?.component : null;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col font-sans">
      <Header onGoHome={handleGoHome} showHomeButton={!!activeGame} />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full h-full max-w-7xl mx-auto flex flex-col">
          {ActiveGameComponent ? (
            <ActiveGameComponent />
          ) : (
            <HomePage onSelectGame={handleSelectGame} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
