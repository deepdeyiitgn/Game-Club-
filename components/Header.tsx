
import React from 'react';

interface HeaderProps {
  onGoHome: () => void;
  showHomeButton: boolean;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, showHomeButton }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="font-bold text-xl text-cyan-400">Deep Dey</span>
          </div>
          {showHomeButton && (
            <button
              onClick={onGoHome}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-semibold transition-colors duration-200"
            >
              Back to Games
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
