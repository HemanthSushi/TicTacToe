// ==========================================
// Tic Tac Toe - Vanilla JavaScript
// Modular Bot AI Structure (Minimax-ready)
// ==========================================

(function() {
  'use strict';

  // ==========================================
  // Game State
  // ==========================================
  let gameState = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    gameMode: null, // 'bot' or 'multiplayer'
    gameActive: false,
    winner: null,
    botThinking: false // Flag to prevent multiple bot moves
  };

  // ==========================================
  // Score Management (localStorage)
  // ==========================================
  const scoreManager = {
    load() {
      return {
        botWins: parseInt(localStorage.getItem('ttt-bot-wins') || '0'),
        playerWins: parseInt(localStorage.getItem('ttt-player-wins') || '0'),
        draws: parseInt(localStorage.getItem('ttt-draws') || '0')
      };
    },
    save(scores) {
      localStorage.setItem('ttt-bot-wins', scores.botWins);
      localStorage.setItem('ttt-player-wins', scores.playerWins);
      localStorage.setItem('ttt-draws', scores.draws);
    },
    increment(type) {
      const scores = this.load();
      scores[type]++;
      this.save(scores);
      this.updateDisplay();
    },
    updateDisplay() {
      const scores = this.load();
      document.getElementById('bot-wins').textContent = scores.botWins;
      document.getElementById('player-wins').textContent = scores.playerWins;
      document.getElementById('draws').textContent = scores.draws;
    }
  };

  // ==========================================
  // Sound Effects (Web Audio API)
  // ==========================================
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();

  const soundEffects = {
    playMove() {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 600;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    },
    
    playWin() {
      const notes = [523.25, 659.25, 783.99]; // C, E, G
      notes.forEach((freq, index) => {
        setTimeout(() => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.value = freq;
          oscillator.type = 'sine';
          
          gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.3);
        }, index * 100);
      });
    },
    
    playDraw() {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 200;
      oscillator.type = 'sawtooth';
      
      gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.4);
    }
  };

  // ==========================================
  // Winning Combinations
  // ==========================================
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  // ==========================================
  // Game Logic
  // ==========================================
  function checkWinner() {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (gameState.board[a] && 
          gameState.board[a] === gameState.board[b] && 
          gameState.board[a] === gameState.board[c]) {
        return { winner: gameState.board[a], pattern };
      }
    }
    
    if (gameState.board.every(cell => cell !== '')) {
      return { winner: 'draw', pattern: null };
    }
    
    return null;
  }

  function drawWinningLine(pattern) {
    const board = document.getElementById('board');
    const boardRect = board.getBoundingClientRect();
    const svg = document.getElementById('winning-line');
    const line = svg.querySelector('line');
    
    const cells = document.querySelectorAll('.cell');
    const startCell = cells[pattern[0]].getBoundingClientRect();
    const endCell = cells[pattern[2]].getBoundingClientRect();
    
    const startX = startCell.left - boardRect.left + startCell.width / 2;
    const startY = startCell.top - boardRect.top + startCell.height / 2;
    const endX = endCell.left - boardRect.left + endCell.width / 2;
    const endY = endCell.top - boardRect.top + endCell.height / 2;
    
    line.setAttribute('x1', startX);
    line.setAttribute('y1', startY);
    line.setAttribute('x2', endX);
    line.setAttribute('y2', endY);
    
    svg.classList.add('show');
    
    pattern.forEach(index => {
      cells[index].classList.add('winning-cell');
    });
  }

  function updateStatus(message) {
    document.getElementById('status-text').textContent = message;
  }

  function makeMove(index, player) {
    if (gameState.board[index] !== '' || !gameState.gameActive) {
      return false;
    }
    
    gameState.board[index] = player;
    const cell = document.querySelector(`.cell[data-index="${index}"]`);
    cell.textContent = player;
    cell.classList.add('taken', `player-${player.toLowerCase()}`);
    
    soundEffects.playMove();
    
    const result = checkWinner();
    if (result) {
      gameState.gameActive = false;
      gameState.winner = result.winner;
      
      if (result.winner === 'draw') {
        updateStatus("It's a Draw! 🤝");
        soundEffects.playDraw();
        scoreManager.increment('draws');
      } else {
        const winnerName = gameState.gameMode === 'bot' 
          ? (result.winner === 'X' ? 'You Win!' : 'Bot Wins!') 
          : `Player ${result.winner} Wins!`;
        updateStatus(winnerName + ' 🎉');
        soundEffects.playWin();
        drawWinningLine(result.pattern);
        
        if (gameState.gameMode === 'bot') {
          if (result.winner === 'X') {
            scoreManager.increment('playerWins');
          } else {
            scoreManager.increment('botWins');
          }
        }
      }
      return true;
    }
    
    gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    
    if (gameState.gameMode === 'multiplayer') {
      updateStatus(`Player ${gameState.currentPlayer}'s turn`);
    } else if (gameState.currentPlayer === 'X') {
      updateStatus('Your turn (X)');
    } else {
      updateStatus('Bot is thinking...');
    }
    
    return true;
  }

  // ==========================================
  // Bot AI (Modular Structure - Minimax Ready)
  // ==========================================
  const botAI = {
    // Strategy: Try to win -> Block player -> Random
    // This structure can be easily replaced with minimax
    
    getMove(board) {
      // Try to win
      const winMove = this.findWinningMove(board, 'O');
      if (winMove !== -1) return winMove;
      
      // Block player from winning
      const blockMove = this.findWinningMove(board, 'X');
      if (blockMove !== -1) return blockMove;
      
      // Take center if available
      if (board[4] === '') return 4;
      
      // Take random corner or side
      return this.getRandomMove(board);
    },
    
    findWinningMove(board, player) {
      for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        const values = [board[a], board[b], board[c]];
        
        if (values.filter(v => v === player).length === 2 && values.includes('')) {
          if (board[a] === '') return a;
          if (board[b] === '') return b;
          if (board[c] === '') return c;
        }
      }
      return -1;
    },
    
    getRandomMove(board) {
      const availableMoves = board
        .map((cell, index) => cell === '' ? index : null)
        .filter(index => index !== null);
      
      return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    },
    
    // Future: Replace with minimax
    // minimax(board, depth, isMaximizing) { ... }
  };

  function botMove() {
    if (!gameState.gameActive || gameState.currentPlayer !== 'O' || gameState.botThinking) {
      return;
    }
    
    gameState.botThinking = true;
    
    setTimeout(() => {
      const move = botAI.getMove(gameState.board);
      if (move !== undefined && move !== -1 && gameState.gameActive) {
        makeMove(move, 'O');
      }
      gameState.botThinking = false;
    }, 500); // Slight delay for realism
  }

  // ==========================================
  // Game Controls
  // ==========================================
  function resetGame() {
    gameState.board = ['', '', '', '', '', '', '', '', ''];
    gameState.currentPlayer = 'X';
    gameState.gameActive = true;
    gameState.winner = null;
    gameState.botThinking = false;
    
    document.querySelectorAll('.cell').forEach(cell => {
      cell.textContent = '';
      cell.classList.remove('taken', 'player-x', 'player-o', 'winning-cell');
    });
    
    document.getElementById('winning-line').classList.remove('show');
    
    if (gameState.gameMode === 'bot') {
      updateStatus('Your turn (X)');
      document.getElementById('game-mode-label').textContent = 'vs Bot';
    } else {
      updateStatus("Player X's turn");
      document.getElementById('game-mode-label').textContent = 'Multiplayer';
    }
  }

  function startGame(mode) {
    gameState.gameMode = mode;
    resetGame();
    
    document.getElementById('mode-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
  }

  function backToMenu() {
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('mode-screen').classList.add('active');
    gameState.gameActive = false;
  }

  // ==========================================
  // Event Listeners
  // ==========================================
  function initEventListeners() {
    // Mode selection
    document.getElementById('bot-mode-btn').addEventListener('click', () => {
      startGame('bot');
    });
    
    document.getElementById('multiplayer-mode-btn').addEventListener('click', () => {
      startGame('multiplayer');
    });
    
    // Board clicks
    document.querySelectorAll('.cell').forEach(cell => {
      cell.addEventListener('click', (e) => {
        const index = parseInt(e.target.dataset.index);
        
        if (gameState.gameMode === 'bot' && gameState.currentPlayer === 'O') {
          return; // Don't allow clicks during bot's turn
        }
        
        const moved = makeMove(index, gameState.currentPlayer);
        
        if (moved && gameState.gameMode === 'bot' && gameState.gameActive) {
          botMove();
        }
      });
    });
    
    // Restart button
    document.getElementById('restart-btn').addEventListener('click', resetGame);
    
    // Back button
    document.getElementById('back-btn').addEventListener('click', backToMenu);
  }

  // ==========================================
  // Initialize App
  // ==========================================
  let initialized = false;
  
  function init() {
    // Prevent multiple initializations
    if (initialized) {
      return;
    }
    initialized = true;
    
    scoreManager.updateDisplay();
    initEventListeners();
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose init globally for React component to call
  window.TicTacToeGame = { init };

})();