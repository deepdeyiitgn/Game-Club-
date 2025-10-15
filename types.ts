import React from 'react';

export enum GameId {
  TicTacToe = 'tic-tac-toe',
  Memory = 'memory',
  Snake = 'snake',
  Quiz = 'quiz',
  Chess = 'chess',
  Ludo = 'ludo',
  Uno = 'uno',
  Racing = 'racing',
}

export interface Game {
  id: GameId;
  name: string;
  description: string;
  Icon: React.FC<{ className?: string }>;
  component: React.FC;
  isAvailable: boolean;
  instructions: string[];
}
