import React, { useState, useMemo, useEffect } from 'react';
import { questions, Question } from './questions';
import { shuffleArray } from '../../utils';
import InstructionsModal from '../../components/InstructionsModal';
import useGameStats from '../../hooks/useGameStats';
import { GameId } from '../../types';

const QuizGame: React.FC = () => {
    const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
    const { stats, updateHighScore, resetStats } = useGameStats(GameId.Quiz);

    const isGameOver = useMemo(() => currentQuestionIndex >= gameQuestions.length, [currentQuestionIndex, gameQuestions.length]);

    const startNewGame = () => {
        setGameQuestions(shuffleArray(questions).slice(0, 5)); // 5 questions per game
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
    };

    useEffect(() => {
        startNewGame();
    }, []);

    useEffect(() => {
        if (isGameOver && gameQuestions.length > 0) {
            updateHighScore(score);
        }
    }, [isGameOver, score, updateHighScore, gameQuestions.length]);

    const handleAnswer = (option: string) => {
        if (isAnswered) return;

        setSelectedAnswer(option);
        setIsAnswered(true);

        if (option === gameQuestions[currentQuestionIndex].answer) {
            setScore(s => s + 1);
        }

        setTimeout(() => {
            setCurrentQuestionIndex(i => i + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        }, 1500);
    };

    const getButtonClass = (option: string) => {
        if (!isAnswered) {
            return 'bg-gray-700 hover:bg-gray-600';
        }
        const currentAnswer = gameQuestions[currentQuestionIndex].answer;
        if (option === currentAnswer) {
            return 'bg-green-600';
        }
        if (option === selectedAnswer && option !== currentAnswer) {
            return 'bg-red-600';
        }
        return 'bg-gray-700 opacity-50';
    };

    if (gameQuestions.length === 0) {
        return <div>Loading...</div>;
    }

    if (isGameOver) {
        return (
            <div className="flex flex-col items-center justify-center w-full h-full text-center">
                <h2 className="text-3xl font-bold text-cyan-400 mb-2">Quiz Complete!</h2>
                <p className="text-xl mb-4">Your final score is {score} out of {gameQuestions.length}.</p>
                <button
                    className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-semibold"
                    onClick={startNewGame}
                >
                    Play Again
                </button>
                 <div className="mt-4 flex justify-center space-x-4">
                    <button onClick={() => setIsInstructionsOpen(true)} className="text-sm text-gray-400 hover:text-white">How to Play</button>
                    <button onClick={resetStats} className="text-sm text-gray-400 hover:text-white">Reset Stats</button>
                </div>
                 <div className="mt-2 text-sm text-gray-300">
                    High Score: {stats.highScore || 0}
                </div>
                <InstructionsModal
                    isOpen={isInstructionsOpen}
                    onClose={() => setIsInstructionsOpen(false)}
                    title="Quiz Instructions"
                    instructions={quizInstructions}
                />
            </div>
        );
    }
    
    const currentQuestion = gameQuestions[currentQuestionIndex];

    return (
        <div className="flex flex-col items-center justify-center w-full h-full max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold mb-4 text-cyan-400">GK Quiz</h1>
            <div className="w-full bg-gray-800 p-8 rounded-lg shadow-lg">
                <div className="mb-4 text-right text-lg">
                    <span>Question {currentQuestionIndex + 1} / {gameQuestions.length}</span>
                    <span className="ml-4">Score: {score}</span>
                </div>
                <h2 className="text-2xl font-semibold mb-6 text-center">{currentQuestion.question}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option) => (
                        <button
                            key={option}
                            onClick={() => handleAnswer(option)}
                            disabled={isAnswered}
                            className={`w-full p-4 rounded-lg text-lg transition-all duration-300 ${getButtonClass(option)}`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>
            <div className="mt-4">
                <button onClick={() => setIsInstructionsOpen(true)} className="text-sm text-gray-400 hover:text-white">How to Play</button>
            </div>
             <InstructionsModal
                isOpen={isInstructionsOpen}
                onClose={() => setIsInstructionsOpen(false)}
                title="Quiz Instructions"
                instructions={quizInstructions}
            />
        </div>
    );
};

export const quizInstructions = [
    "You will be presented with a series of multiple-choice questions.",
    "Read each question carefully and select the answer you think is correct.",
    "After selecting an answer, the correct answer will be revealed.",
    "Your score is based on the number of correct answers.",
    "Try to answer as many questions correctly as possible to get a high score!",
];

export default QuizGame;
