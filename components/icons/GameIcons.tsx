
import React from 'react';

export const TicTacToeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3h18v18H3z"></path>
    <path d="M3 9h18"></path>
    <path d="M3 15h18"></path>
    <path d="M9 3v18"></path>
    <path d="M15 3v18"></path>
  </svg>
);

export const MemoryIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2a10 10 0 1 0 10 10c0-4-3-7-7-7"></path>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"></path>
    <path d="M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0Z"></path>
  </svg>
);

export const SnakeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 12h12"></path>
    <path d="m6 12 4-4"></path>
    <path d="m18 12-4 4"></path>
    <path d="M12 6V4"></path>
    <path d="M12 20v-2"></path>
    <path d="M9 7.5c.5-.5 1-1 2-1s1.5.5 2 1"></path>
    <path d="M9 16.5c.5.5 1 1 2 1s1.5-.5 2-1"></path>
  </svg>
);

export const QuizIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <path d="M12 17h.01"></path>
  </svg>
);

export const ChessIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l2 4h-4l2-4z"></path>
    <path d="M14 6l-2 8-2-8h4z"></path>
    <path d="M10 14h4"></path>
    <path d="M8 18h8"></path>
    <path d="M6 22h12"></path>
  </svg>
);

export const LudoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3h18v18H3z"></path>
    <path d="M3 12h18"></path>
    <path d="M12 3v18"></path>
    <path d="M12 12L3 3"></path>
    <path d="M12 12l9 9"></path>
    <path d="M12 12L3 21"></path>
    <path d="M12 12l9-9"></path>
  </svg>
);

export const UnoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.5C6.201 2.5 2.5 6.201 2.5 12S6.201 21.5 12 21.5 21.5 17.799 21.5 12 17.799 2.5 12 2.5Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M10.119 15.002H8V9.002h2.119c1.981 0 3.25 1.01 3.25 3.031 0 1.959-1.332 2.969-3.25 2.969Zm0-1.25c1.331 0 1.969-.65 1.969-1.719s-.638-1.75-1.969-1.75H9.2v3.469h.919Z" fill="currentColor"/>
        <path d="M14.502 15.002h1.2V9.002h-1.2v6Z" fill="currentColor"/>
    </svg>
);

export const RacingIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 15.5C4 17.433 5.567 19 7.5 19H16.5c1.933 0 3.5-1.567 3.5-3.5V12c0-1.933-1.567-3.5-3.5-3.5H7.5C5.567 8.5 4 10.067 4 12v3.5Z"></path>
        <path d="M7 12H17"></path>
        <path d="M19 12l-2.5 2.5"></path>
        <path d="M5 12l2.5-2.5"></path>
        <path d="M8 8.5L6 5"></path>
        <path d="M16 8.5L18 5"></path>
    </svg>
);
