// FIX: Replaced placeholder content with actual game constants and imports.
import React from 'react';
import { Game, GameId } from './types';
import {
  TicTacToeIcon,
  MemoryIcon,
  SnakeIcon,
  QuizIcon,
  ChessIcon,
  LudoIcon,
  UnoIcon,
  RacingIcon,
} from './components/icons/GameIcons';

// Game Components and Instructions
import TicTacToe, { ticTacToeInstructions } from './games/TicTacToe/TicTacToe';
import MemoryGame, { memoryGameInstructions } from './games/MemoryGame/MemoryGame';
import SnakeGame, { snakeInstructions } from './games/Snake/Snake';
import QuizGame, { quizInstructions } from './games/Quiz/Quiz';
import Chess from './games/Chess/Chess';
import Ludo from './games/Ludo/Ludo';
import Uno from './games/Uno/Uno';
import Racing from './games/Racing/Racing';

export const GAMES: Game[] = [
  {
    id: GameId.TicTacToe,
    name: 'Tic Tac Toe',
    description: 'The classic game of noughts and crosses. Can you outsmart your opponent?',
    Icon: TicTacToeIcon,
    component: TicTacToe,
    isAvailable: true,
    instructions: ticTacToeInstructions,
  },
  {
    id: GameId.Memory,
    name: 'Memory Game',
    description: 'Test your memory by finding matching pairs of cards.',
    Icon: MemoryIcon,
    component: MemoryGame,
    isAvailable: true,
    instructions: memoryGameInstructions,
  },
  {
    id: GameId.Snake,
    name: 'Snake',
    description: 'Control a snake to eat food and grow longer without hitting walls or itself.',
    Icon: SnakeIcon,
    component: SnakeGame,
    isAvailable: true,
    instructions: snakeInstructions,
  },
  {
    id: GameId.Quiz,
    name: 'GK Quiz',
    description: 'Test your general knowledge with a variety of challenging questions.',
    Icon: QuizIcon,
    component: QuizGame,
    isAvailable: true,
    instructions: quizInstructions,
  },
  {
    id: GameId.Chess,
    name: 'Chess',
    description: 'The ultimate strategy board game. Outwit your opponent.',
    Icon: ChessIcon,
    component: Chess,
    isAvailable: false,
    instructions: [],
  },
  {
    id: GameId.Ludo,
    name: 'Ludo',
    description: 'A classic dice game for family and friends. Race your tokens to the finish.',
    Icon: LudoIcon,
    component: Ludo,
    isAvailable: false,
    instructions: [],
  },
  {
    id: GameId.Uno,
    name: 'Uno',
    description: 'The fast-paced card game where you match colors and numbers.',
    Icon: UnoIcon,
    component: Uno,
    isAvailable: false,
    instructions: [],
  },
  {
    id: GameId.Racing,
    name: '2D Racing',
    description: 'Get behind the wheel in this thrilling top-down racing game.',
    Icon: RacingIcon,
    component: Racing,
    isAvailable: false,
    instructions: [],
  },
];
