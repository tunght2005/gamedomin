import { useState, useCallback, useEffect } from 'react';

export type CellState = {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
};

export type GameState = 'idle' | 'playing' | 'won' | 'lost';

export type Difficulty = 'easy' | 'medium' | 'hard';

export const DIFFICULTY_CONFIG = {
  easy: { rows: 9, cols: 9, mines: 10 },
  medium: { rows: 16, cols: 16, mines: 40 },
  hard: { rows: 16, cols: 30, mines: 99 },
};

const createEmptyGrid = (rows: number, cols: number): CellState[][] => {
  return Array(rows).fill(null).map(() =>
    Array(cols).fill(null).map(() => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      adjacentMines: 0,
    }))
  );
};

const placeMines = (
  grid: CellState[][],
  rows: number,
  cols: number,
  mineCount: number,
  excludeRow: number,
  excludeCol: number
): CellState[][] => {
  const newGrid = grid.map(row => row.map(cell => ({ ...cell })));
  let minesPlaced = 0;

  while (minesPlaced < mineCount) {
    const row = Math.floor(Math.random() * rows);
    const col = Math.floor(Math.random() * cols);

    // Don't place mine on first clicked cell or its neighbors
    const isExcluded = Math.abs(row - excludeRow) <= 1 && Math.abs(col - excludeCol) <= 1;

    if (!newGrid[row][col].isMine && !isExcluded) {
      newGrid[row][col].isMine = true;
      minesPlaced++;
    }
  }

  // Calculate adjacent mines
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!newGrid[row][col].isMine) {
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = row + dr;
            const nc = col + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && newGrid[nr][nc].isMine) {
              count++;
            }
          }
        }
        newGrid[row][col].adjacentMines = count;
      }
    }
  }

  return newGrid;
};

const MAX_HINTS = 3;

export const useMinesweeper = (difficulty: Difficulty) => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const [grid, setGrid] = useState<CellState[][]>(() => createEmptyGrid(config.rows, config.cols));
  const [gameState, setGameState] = useState<GameState>('idle');
  const [flagCount, setFlagCount] = useState(0);
  const [time, setTime] = useState(0);
  const [isFirstClick, setIsFirstClick] = useState(true);
  const [hintsRemaining, setHintsRemaining] = useState(MAX_HINTS);

  // Reset when difficulty changes
  useEffect(() => {
    resetGame();
  }, [difficulty]);

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const resetGame = useCallback(() => {
    const newConfig = DIFFICULTY_CONFIG[difficulty];
    setGrid(createEmptyGrid(newConfig.rows, newConfig.cols));
    setGameState('idle');
    setFlagCount(0);
    setTime(0);
    setIsFirstClick(true);
    setHintsRemaining(MAX_HINTS);
  }, [difficulty]);

  const revealCell = useCallback((row: number, col: number, currentGrid: CellState[][]): CellState[][] => {
    const newGrid = currentGrid.map(r => r.map(c => ({ ...c })));
    const stack: [number, number][] = [[row, col]];

    while (stack.length > 0) {
      const [r, c] = stack.pop()!;
      
      if (r < 0 || r >= config.rows || c < 0 || c >= config.cols) continue;
      if (newGrid[r][c].isRevealed || newGrid[r][c].isFlagged) continue;

      newGrid[r][c].isRevealed = true;

      if (newGrid[r][c].adjacentMines === 0 && !newGrid[r][c].isMine) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            stack.push([r + dr, c + dc]);
          }
        }
      }
    }

    return newGrid;
  }, [config.rows, config.cols]);

  const checkWin = useCallback((currentGrid: CellState[][]): boolean => {
    for (let row = 0; row < config.rows; row++) {
      for (let col = 0; col < config.cols; col++) {
        const cell = currentGrid[row][col];
        if (!cell.isMine && !cell.isRevealed) {
          return false;
        }
      }
    }
    return true;
  }, [config.rows, config.cols]);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameState === 'won' || gameState === 'lost') return;
    if (grid[row][col].isRevealed || grid[row][col].isFlagged) return;

    let currentGrid = grid;

    if (isFirstClick) {
      currentGrid = placeMines(grid, config.rows, config.cols, config.mines, row, col);
      setIsFirstClick(false);
      setGameState('playing');
    }

    if (currentGrid[row][col].isMine) {
      // Reveal all mines
      const newGrid = currentGrid.map(r => r.map(c => ({
        ...c,
        isRevealed: c.isMine ? true : c.isRevealed,
      })));
      setGrid(newGrid);
      setGameState('lost');
      return;
    }

    const newGrid = revealCell(row, col, currentGrid);
    setGrid(newGrid);

    if (checkWin(newGrid)) {
      setGameState('won');
    }
  }, [grid, gameState, isFirstClick, config, revealCell, checkWin]);

  const handleCellRightClick = useCallback((row: number, col: number) => {
    if (gameState === 'won' || gameState === 'lost') return;
    if (grid[row][col].isRevealed) return;

    setGrid(prev => {
      const newGrid = prev.map(r => r.map(c => ({ ...c })));
      const cell = newGrid[row][col];
      
      if (cell.isFlagged) {
        cell.isFlagged = false;
        setFlagCount(f => f - 1);
      } else if (flagCount < config.mines) {
        cell.isFlagged = true;
        setFlagCount(f => f + 1);
      }
      
      return newGrid;
    });
  }, [grid, gameState, flagCount, config.mines]);

  const useHint = useCallback(() => {
    if (gameState !== 'playing' || hintsRemaining <= 0) return false;

    // Find all safe unrevealed cells
    const safeCells: { row: number; col: number }[] = [];
    for (let row = 0; row < config.rows; row++) {
      for (let col = 0; col < config.cols; col++) {
        const cell = grid[row][col];
        if (!cell.isMine && !cell.isRevealed && !cell.isFlagged) {
          safeCells.push({ row, col });
        }
      }
    }

    if (safeCells.length === 0) return false;

    // Pick a random safe cell
    const randomCell = safeCells[Math.floor(Math.random() * safeCells.length)];
    const newGrid = revealCell(randomCell.row, randomCell.col, grid);
    setGrid(newGrid);
    setHintsRemaining(h => h - 1);

    if (checkWin(newGrid)) {
      setGameState('won');
    }

    return true;
  }, [grid, gameState, hintsRemaining, config.rows, config.cols, revealCell, checkWin]);

  return {
    grid,
    gameState,
    flagCount,
    mineCount: config.mines,
    time,
    rows: config.rows,
    cols: config.cols,
    hintsRemaining,
    maxHints: MAX_HINTS,
    handleCellClick,
    handleCellRightClick,
    resetGame,
    useHint,
  };
};
