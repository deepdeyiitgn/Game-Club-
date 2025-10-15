import React, { useState, useEffect, useRef, useCallback } from 'react';
import InstructionsModal from '../../components/InstructionsModal';
import useGameStats from '../../hooks/useGameStats';
import { GameId } from '../../types';

const BOARD_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_FOOD = { x: 15, y: 15 };
const DIRECTIONS: { [key: string]: { x: number, y: number } } = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

const SnakeGame: React.FC = () => {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [food, setFood] = useState(INITIAL_FOOD);
    const [direction, setDirection] = useState(DIRECTIONS.ArrowRight);
    const [speed, setSpeed] = useState<number | null>(200);
    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
    const { stats, updateHighScore, resetStats } = useGameStats(GameId.Snake);
    
    const gameBoardRef = useRef<HTMLDivElement>(null);

    const generateFood = useCallback(() => {
        let newFood;
        do {
            newFood = {
                x: Math.floor(Math.random() * BOARD_SIZE),
                y: Math.floor(Math.random() * BOARD_SIZE),
            };
        } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        setFood(newFood);
    }, [snake]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (DIRECTIONS[e.key]) {
            // Prevent snake from reversing
            if (
                (direction.x === 1 && DIRECTIONS[e.key].x === -1) ||
                (direction.x === -1 && DIRECTIONS[e.key].x === 1) ||
                (direction.y === 1 && DIRECTIONS[e.key].y === -1) ||
                (direction.y === -1 && DIRECTIONS[e.key].y === 1)
            ) {
                return;
            }
            setDirection(DIRECTIONS[e.key]);
        }
    }, [direction]);
    
    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const resetGame = () => {
        setSnake(INITIAL_SNAKE);
        generateFood();
        setDirection(DIRECTIONS.ArrowRight);
        setSpeed(200);
        updateHighScore(score);
        setScore(0);
        setIsGameOver(false);
    };

    useEffect(() => {
        if (isGameOver) return;

        const gameInterval = setInterval(() => {
            const newSnake = [...snake];
            const head = { ...newSnake[0] };
            head.x += direction.x;
            head.y += direction.y;

            // Wall collision
            if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
                setIsGameOver(true);
                return;
            }

            // Self collision
            if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
                setIsGameOver(true);
                return;
            }

            newSnake.unshift(head);
            
            // Food collision
            if (head.x === food.x && head.y === food.y) {
                setScore(s => s + 1);
                generateFood();
                setSpeed(s => Math.max(50, s! * 0.95));
            } else {
                newSnake.pop();
            }
            
            setSnake(newSnake);
        }, speed);

        return () => clearInterval(gameInterval);
    }, [snake, direction, speed, food, generateFood, isGameOver]);

    useEffect(() => {
        if (gameBoardRef.current) {
            gameBoardRef.current.focus();
        }
    }, []);

    return (
        <div className="flex flex-col items-center justify-center w-full h-full">
            <h1 className="text-4xl font-bold mb-2 text-cyan-400">Snake</h1>
            <div className="mb-2 text-2xl">Score: {score}</div>
            <div 
                ref={gameBoardRef}
                className="relative bg-gray-800 border-2 border-gray-700" 
                style={{ width: BOARD_SIZE * CELL_SIZE, height: BOARD_SIZE * CELL_SIZE }}
                tabIndex={0}
            >
                {isGameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-white z-10">
                        <h2 className="text-3xl font-bold mb-4">Game Over!</h2>
                        <button
                            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-md font-semibold"
                            onClick={resetGame}
                        >
                            Play Again
                        </button>
                    </div>
                )}
                {snake.map((segment, index) => (
                    <div 
                        key={index} 
                        className="absolute bg-green-500"
                        style={{ left: segment.x * CELL_SIZE, top: segment.y * CELL_SIZE, width: CELL_SIZE, height: CELL_SIZE }}
                    />
                ))}
                <div 
                    className="absolute bg-red-500 rounded-full"
                    style={{ left: food.x * CELL_SIZE, top: food.y * CELL_SIZE, width: CELL_SIZE, height: CELL_SIZE }}
                />
            </div>
             <div className="mt-4 flex space-x-4">
                <button onClick={() => setIsInstructionsOpen(true)} className="text-sm text-gray-400 hover:text-white">How to Play</button>
                <button onClick={resetStats} className="text-sm text-gray-400 hover:text-white">Reset Stats</button>
            </div>
             <div className="mt-2 text-sm text-gray-300">
                High Score: {stats.highScore || 0}
            </div>
            <InstructionsModal
                isOpen={isInstructionsOpen}
                onClose={() => setIsInstructionsOpen(false)}
                title="Snake Instructions"
                instructions={snakeInstructions}
            />
        </div>
    );
};

export const snakeInstructions = [
    "Use the Arrow Keys (Up, Down, Left, Right) to control the snake.",
    "Your goal is to eat the red food that appears on the screen.",
    "Each time you eat food, the snake grows longer and you score a point.",
    "The game ends if the snake hits the walls or runs into its own body.",
    "Try to get the highest score possible!",
];

export default SnakeGame;
