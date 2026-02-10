import { useEffect, useRef } from 'react';
import '@/tictactoe.css';

const TicTacToe = () => {
  const containerRef = useRef(null);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || scriptLoadedRef.current) return;

    // Mark as loaded to prevent duplicate loads
    scriptLoadedRef.current = true;

    // Initialize the game when component mounts
    const script = document.createElement('script');
    script.src = '/tictactoe.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div ref={containerRef} id="tic-tac-toe-root">
      {/* Mode Selection Screen */}
      <div id="mode-screen" className="screen active" data-testid="mode-screen">
        <div className="game-container">
          <h1 className="game-title" data-testid="game-title">Tic Tac Toe</h1>
          <p className="game-subtitle">Choose your game mode</p>
          <div className="mode-buttons">
            <button className="mode-btn" id="bot-mode-btn" data-testid="bot-mode-btn">
              <span className="mode-icon">🤖</span>
              <span className="mode-text">Player vs Bot</span>
            </button>
            <button className="mode-btn" id="multiplayer-mode-btn" data-testid="multiplayer-mode-btn">
              <span className="mode-icon">👥</span>
              <span className="mode-text">Multiplayer</span>
            </button>
          </div>
          <div className="score-board" data-testid="score-board">
            <div className="score-item">
              <span className="score-label">Bot Wins</span>
              <span className="score-value" id="bot-wins" data-testid="bot-wins">0</span>
            </div>
            <div className="score-item">
              <span className="score-label">Player Wins</span>
              <span className="score-value" id="player-wins" data-testid="player-wins">0</span>
            </div>
            <div className="score-item">
              <span className="score-label">Draws</span>
              <span className="score-value" id="draws" data-testid="draws">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Game Screen */}
      <div id="game-screen" className="screen" data-testid="game-screen">
        <div className="game-container">
          <h1 className="game-title small" data-testid="game-screen-title">Tic Tac Toe</h1>
          
          <div className="status-bar" data-testid="status-bar">
            <div className="turn-indicator" data-testid="turn-indicator">
              <span id="status-text" data-testid="status-text">Your turn (X)</span>
            </div>
            <div className="game-mode-label" id="game-mode-label" data-testid="game-mode-label">vs Bot</div>
          </div>

          <div className="board" id="board" data-testid="board">
            <div className="cell" data-index="0" data-testid="cell-0"></div>
            <div className="cell" data-index="1" data-testid="cell-1"></div>
            <div className="cell" data-index="2" data-testid="cell-2"></div>
            <div className="cell" data-index="3" data-testid="cell-3"></div>
            <div className="cell" data-index="4" data-testid="cell-4"></div>
            <div className="cell" data-index="5" data-testid="cell-5"></div>
            <div className="cell" data-index="6" data-testid="cell-6"></div>
            <div className="cell" data-index="7" data-testid="cell-7"></div>
            <div className="cell" data-index="8" data-testid="cell-8"></div>
            <svg className="winning-line" id="winning-line" data-testid="winning-line">
              <line x1="0" y1="0" x2="0" y2="0" stroke="#FF6B6B" strokeWidth="8" strokeLinecap="round"/>
            </svg>
          </div>

          <div className="game-actions">
            <button className="action-btn restart-btn" id="restart-btn" data-testid="restart-btn">
              <span>🔄</span> Restart
            </button>
            <button className="action-btn back-btn" id="back-btn" data-testid="back-btn">
              <span>🏠</span> Back to Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicTacToe;
