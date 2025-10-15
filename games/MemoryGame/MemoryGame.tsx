import React, { useState, useEffect, useMemo } from 'react';
import { shuffleArray } from '../../utils';
import InstructionsModal from '../../components/InstructionsModal';
import useGameStats from '../../hooks/useGameStats';
import { GameId } from '../../types';

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

const MemoryGame: React.FC = () => {
    const [cards, setCards] = useState(() => shuffleArray([...EMOJIS, ...EMOJIS]));
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matched, setMatched] = useState<string[]>([]);
    const [moves, setMoves] = useState(0);
    const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
    const { stats, updateBestScore, resetStats } = useGameStats(GameId.Memory);

    const isGameOver = useMemo(() => matched.length === EMOJIS.length, [matched]);

    useEffect(() => {
        if (flipped.length === 2) {
            setMoves(m => m + 1);
            const [first, second] = flipped;
            if (cards[first] === cards[second]) {
                setMatched(m => [...m, cards[first]]);
            }
            setTimeout(() => setFlipped([]), 1000);
        }
    }, [flipped, cards]);
    
    useEffect(() => {
        if (isGameOver) {
            updateBestScore(moves);
        }
    }, [isGameOver, moves, updateBestScore]);

    const handleCardClick = (index: number) => {
        if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index])) {
            return;
        }
        setFlipped(f => [...f, index]);
    };

    const handleRestart = () => {
        setCards(shuffleArray([...EMOJIS, ...EMOJIS]));
        setFlipped([]);
        setMatched([]);
        setMoves(0);
    };
    
    // Simple utility to add styles needed for the card flip animation
    useEffect(() => {
        const styleId = 'memory-game-styles';
        if (!document.getElementById(styleId)) {
            const style = document.createElement('style');
            style.id = styleId;
            style.innerHTML = `
                .rotate-y-180 { transform: rotateY(180deg); }
                .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
            `;
            document.head.appendChild(style);
        }
    }, []);

    return (
        <div className="flex flex-col items-center justify-center w-full h-full">
            <h1 className="text-4xl font-bold mb-4 text-cyan-400">Memory Game</h1>
            <div className="mb-4 text-2xl">Moves: {moves}</div>
            <div className="grid grid-cols-4 gap-4 mb-4" style={{ perspective: '1000px' }}>
                {cards.map((card, index) => {
                    const isFlipped = flipped.includes(index) || matched.includes(card);
                    return (
                        <div
                            key={index}
                            className={`w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center cursor-pointer transform transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}
                            style={{ transformStyle: 'preserve-3d' }}
                            onClick={() => handleCardClick(index)}
                        >
                            <div className="absolute w-full h-full bg-purple-600 rounded-lg backface-hidden"></div>
                            <div className="absolute w-full h-full bg-gray-700 rounded-lg flex items-center justify-center text-4xl rotate-y-180 backface-hidden">
                                {card}
                            </div>
                        </div>
                    );
                })}
            </div>
            {isGameOver && (
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-green-400 mb-2">You Won!</h2>
                    <p className="mb-4">You found all pairs in {moves} moves.</p>
                    <button
                        className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-semibold transition-colors duration-200"
                        onClick={handleRestart}
                    >
                        Play Again
                    </button>
                </div>
            )}
            <div className="mt-4 flex space-x-4">
                <button onClick={() => setIsInstructionsOpen(true)} className="text-sm text-gray-400 hover:text-white">How to Play</button>
                <button onClick={resetStats} className="text-sm text-gray-400 hover:text-white">Reset Stats</button>
            </div>
             <div className="mt-2 text-sm text-gray-300">
                Best Score (lowest moves): {stats.bestScore === Infinity ? 'N/A' : stats.bestScore}
            </div>
            <InstructionsModal
                isOpen={isInstructionsOpen}
                onClose={() => setIsInstructionsOpen(false)}
                title="Memory Game Instructions"
                instructions={memoryGameInstructions}
            />
        </div>
    );
};

export const memoryGameInstructions = [
    "The game consists of a set of cards, with each card having a matching pair.",
    "Click on a card to flip it over and reveal the image.",
    "Then, click on another card to find its match.",
    "If the two cards match, they will stay face up. If not, they will flip back over.",
    "The goal is to find all the matching pairs in the fewest moves possible.",
    "Good luck and have fun exercising your memory!",
];


export default MemoryGame;
