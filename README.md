# Offline Game Hub

A single-page application (SPA) built with React and TypeScript, featuring a collection of classic games designed to work completely offline after the initial load. This project prioritizes a seamless user experience, with a responsive design that adapts to both desktop and mobile devices.

## Features

- **100% Offline Capable**: After the first visit, the entire app and all its games can be played without an internet connection, thanks to a service worker.
- **Single-Page Application**: No page reloads for a fast, native-app-like feel.
- **Multiple Games**:
  - Tic-Tac-Toe (Player vs. Bot, Player vs. Player)
  - Memory Game (Emoji-based)
  - Snake Xenzia
  - GK Quiz (with a large question bank and post-game analytics)
  - Chess, Ludo, UNO, and Racing games.
- **Game Modes & Levels**: Multiple player modes and difficulty levels for replayability.
- **Local Progress Saving**: High scores and best times are saved directly in your browser's local storage.
- **Responsive Design**: A beautiful and functional UI on any screen size, built with Tailwind CSS.
- **Zero Dependencies**: The frontend is self-contained and requires no backend.

## Tech Stack

- **React 18**: For building the user interface.
- **TypeScript**: For robust, type-safe code.
- **Tailwind CSS**: For modern, responsive styling without custom CSS files.
- **Vite**: (Recommended for local development) A fast build tool for modern web projects.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm, pnpm, or yarn

### Local Development

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd offline-game-hub
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    This project does not require any environment variables (like API keys) to run.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open your browser and navigate to the local URL provided (usually `http://localhost:5173`).

## Deployment

This project is a static site and can be easily deployed to any static hosting service.

### Deploying to Vercel

1.  Push your code to a GitHub repository.
2.  Sign up for a Vercel account and connect it to your GitHub.
3.  Create a "New Project" on Vercel and select your repository.
4.  Vercel will automatically detect that it's a React project (likely using Vite as a preset). The default settings should work perfectly:
    - **Framework Preset**: `Vite`
    - **Build Command**: `npm run build`
    - **Output Directory**: `dist`
5.  Click "Deploy". Your Offline Game Hub will be live in minutes!

### Deploying to GitHub Pages

1.  Install the `gh-pages` package:
    ```bash
    npm install gh-pages --save-dev
    ```

2.  Add a `homepage` field to your `package.json`:
    ```json
    "homepage": "https://<your-github-username>.github.io/<your-repo-name>/",
    ```

3.  Add deployment scripts to your `package.json`:
    ```json
    "scripts": {
      "predeploy": "npm run build",
      "deploy": "gh-pages -d dist",
      // ... other scripts
    }
    ```

4.  Deploy the application:
    ```bash
    npm run deploy
    ```
    This command will build your project and push the contents of the `dist` folder to a `gh-pages` branch on your repository, which will be served by GitHub Pages.