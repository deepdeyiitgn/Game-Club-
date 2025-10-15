import React from 'react';

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  instructions: string[];
}

const InstructionsModal: React.FC<InstructionsModalProps> = ({ isOpen, onClose, title, instructions }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-xl p-6 md:p-8 max-w-lg w-full border border-cyan-500"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-cyan-400">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl">&times;</button>
        </div>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          {instructions.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
        <button
          onClick={onClose}
          className="mt-6 w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-semibold transition-colors duration-200"
        >
          Got it!
        </button>
      </div>
    </div>
  );
};

export default InstructionsModal;