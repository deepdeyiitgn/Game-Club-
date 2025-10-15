import useLocalStorage from './useLocalStorage';
import { GameId } from '../types';

export interface GameStats {
  wins: number;
  losses: number;
  draws: number;
  bestScore?: number;
  highScore?: number;
}

const initialStats: GameStats = {
  wins: 0,
  losses: 0,
  draws: 0,
};

function useGameStats(gameId: GameId) {
  const [stats, setStats] = useLocalStorage<GameStats>(`game-stats-${gameId}`, initialStats);

  const incrementWins = () => setStats(s => ({ ...s, wins: s.wins + 1 }));
  const incrementLosses = () => setStats(s => ({ ...s, losses: s.losses + 1 }));
  const incrementDraws = () => setStats(s => ({ ...s, draws: s.draws + 1 }));
  const updateBestScore = (score: number) => setStats(s => ({ ...s, bestScore: Math.min(s.bestScore || Infinity, score) }));
  const updateHighScore = (score: number) => setStats(s => ({ ...s, highScore: Math.max(s.highScore || 0, score) }));
  const resetStats = () => setStats(initialStats);


  return { stats, incrementWins, incrementLosses, incrementDraws, updateBestScore, updateHighScore, resetStats };
}

export default useGameStats;
