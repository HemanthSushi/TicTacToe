# 🎮 Tic Tac Toe Web Application

A modern, interactive Tic Tac Toe game built with vanilla JavaScript, featuring AI bot gameplay, local multiplayer, and a beautiful pastel-themed UI.

## ✨ Features

### 🎯 Game Modes
- **Player vs Bot (AI)**: Challenge an intelligent bot that tries to win, block your moves, or make strategic plays
- **Player vs Player**: Classic local multiplayer for two players on the same device

### 🤖 Bot AI
- Smart bot logic with priority system:
  1. Try to win the game
  2. Block player from winning
  3. Take strategic positions (center priority)
  4. Random fallback moves
- Modular AI structure ready for Minimax algorithm upgrade
- Realistic thinking delay for better UX

### 🎨 UI/UX Design
- **Peach & Sky Blue** pastel color theme
- App-like interface with smooth animations
- Responsive design (mobile-friendly)
- Hover and click animations
- Winning line animation with SVG
- Soft shadows and rounded cards
- Clean, centered layout

### 🔊 Audio Features
- Sound effects on every move
- Victory celebration sounds
- Draw game sound effects
- Built with Web Audio API (no external dependencies)

### 📊 Score Tracking
- Persistent score tracking using localStorage
- Tracks:
  - Bot wins
  - Player wins
  - Draw games
- Scores persist across browser sessions

### 🎬 Animations
- Smooth screen transitions
- Pop-in animation for X and O marks
- Winning cells highlight effect
- Animated winning line drawing
- Button press animations

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **Vanilla JavaScript**: No frameworks or libraries
- **Web Audio API**: Sound effects
- **localStorage**: Score persistence

## 📁 Project Structure

```
/app/frontend/
├── src/
│   ├── TicTacToe.js          # React wrapper component
│   ├── tictactoe.css         # Complete styling
│   └── App.js                # Main app with routing
├── public/
│   └── tictactoe.js          # Vanilla JS game logic
└── package.json              # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Yarn package manager

### Installation

1. Clone the repository:
```bash
cd /app/frontend
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 🎮 How to Play

### Starting a Game
1. Choose your game mode:
   - Click **"Player vs Bot"** to play against the AI
   - Click **"Multiplayer"** for two-player local game

### Playing
- **Player vs Bot Mode**:
  - You play as **X** (Peach color)
  - Bot plays as **O** (Sky Blue color)
  - Click any empty cell to make your move
  - Bot will respond automatically

- **Multiplayer Mode**:
  - Player 1 is **X** (Peach color)
  - Player 2 is **O** (Sky Blue color)
  - Take turns clicking empty cells

### Winning
- Get three of your marks in a row (horizontal, vertical, or diagonal)
- The winning line will be highlighted with an animated line
- Victory sound plays and score updates

### Game Controls
- **Restart**: Reset the current game while keeping the same mode
- **Back to Menu**: Return to mode selection screen

## 🏗️ Code Architecture

### Modular Structure

The game is built with a clean, modular architecture:

```javascript
// Game State Management
gameState = {
  board: Array(9),
  currentPlayer: 'X' | 'O',
  gameMode: 'bot' | 'multiplayer',
  gameActive: boolean,
  winner: string | null
}

// Core Modules
- scoreManager: Handles localStorage persistence
- soundEffects: Web Audio API implementation
- botAI: Modular AI with upgrade path to Minimax
- Game Logic: Win detection, move validation, turn switching
```

### Bot AI Structure

The bot AI is designed for easy upgrades:

```javascript
const botAI = {
  getMove(board) { /* Current strategy */ },
  findWinningMove(board, player) { /* Smart moves */ },
  getRandomMove(board) { /* Fallback */ },
  // Ready for: minimax(board, depth, isMaximizing) { }
}
```

## 🎨 Color Theme

### Peach Tones
- Primary: `#FFAB91`
- Light: `#FFD4B8`
- Background: `#FFE5D9`

### Sky Blue Tones
- Primary: `#7EC8E3`
- Light: `#A8D8F0`
- Background: `#E8F4F8`

### Neutral
- Background: `#FFF5E4`
- Text: `#2D3748`

## 📱 Responsive Design

- **Desktop**: Optimal experience with hover effects
- **Tablet**: Fully responsive layout
- **Mobile**: Touch-optimized with adjusted sizing
  - Breakpoints: 768px, 480px

## 🔧 Customization

### Upgrading Bot AI to Minimax

To implement Minimax algorithm:

1. Add minimax function to `botAI` object in `/app/frontend/public/tictactoe.js`:

```javascript
minimax(board, depth, isMaximizing) {
  // Check terminal states
  const result = checkWinner();
  if (result) {
    if (result.winner === 'O') return 10 - depth;
    if (result.winner === 'X') return depth - 10;
    return 0;
  }
  
  // Implement minimax logic
  // ...
}
```

2. Replace `getMove()` call with minimax implementation

### Changing Colors

Edit CSS variables in `/app/frontend/src/tictactoe.css`:

```css
/* Update gradient backgrounds */
background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
```

## 🐛 Known Issues

None currently reported.

## 🚀 Future Enhancements

- [ ] Minimax AI algorithm implementation
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Online multiplayer
- [ ] Game history/replay
- [ ] Custom themes
- [ ] Tournament mode
- [ ] Leaderboard system

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

### File Structure

- **TicTacToe.js**: React component wrapper
- **tictactoe.css**: All styles and animations
- **tictactoe.js**: Complete game logic, AI, and interactions

### Key Functions

- `makeMove(index, player)`: Handle player moves
- `checkWinner()`: Detect win/draw conditions
- `botAI.getMove(board)`: AI decision making
- `drawWinningLine(pattern)`: Animate winning line
- `scoreManager`: Persist and display scores

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ using Vanilla JavaScript
