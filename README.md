# 🪨📃✂️ Rock Paper Scissors

A simple Rock Paper Scissors game built with **React** and **Vite**.

## Features

- **Play against the computer** – Choose Rock, Paper, or Scissors and the computer picks randomly.
- **Round tracker** – Tracks how many rounds have been played.
- **Winner display** – Shows who won each round (Player Wins / Computer Wins / Draw).
- **Streak tracker** – Tracks how many consecutive wins the player has.
- **Move history** – Shows all previous moves and their results.
- **Reset button** – Resets the entire game back to the start.

## Tech Stack

- **React** – UI library
- **Vite** – Build tool & dev server
- **Vanilla CSS** – Styling

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/rock-paper-scissors.git
   cd rock-paper-scissors
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5173/`

## Project Structure

```
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx       # Entry point
    ├── App.jsx        # Game logic and UI
    └── index.css      # Styles
```

## How to Play

1. Click on **Rock 🪨**, **Paper 📃**, or **Scissors ✂️**.
2. The computer will randomly pick its choice.
3. The winner is displayed along with both choices.
4. Try to build a winning streak!
5. Click **Reset Game** to start over.

## Game Rules

| You | Computer | Result |
|-----|----------|--------|
| 🪨 Rock | ✂️ Scissors | You win |
| 📃 Paper | 🪨 Rock | You win |
| ✂️ Scissors | 📃 Paper | You win |
| Same | Same | Draw |
