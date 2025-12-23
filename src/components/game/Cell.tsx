import { memo } from 'react';
import { Flag, Bomb } from 'lucide-react';
import { CellState, GameState } from '@/hooks/useMinesweeper';
import { cn } from '@/lib/utils';

interface CellProps {
  cell: CellState;
  row: number;
  col: number;
  gameState: GameState;
  onClick: (row: number, col: number) => void;
  onRightClick: (row: number, col: number) => void;
}

const numberColors: Record<number, string> = {
  1: 'text-num-1',
  2: 'text-num-2',
  3: 'text-num-3',
  4: 'text-num-4',
  5: 'text-num-5',
  6: 'text-num-6',
  7: 'text-num-7',
  8: 'text-num-8',
};

export const Cell = memo(({ cell, row, col, gameState, onClick, onRightClick }: CellProps) => {
  const handleClick = () => onClick(row, col);
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onRightClick(row, col);
  };

  const isGameOver = gameState === 'won' || gameState === 'lost';
  const showMine = cell.isRevealed && cell.isMine;
  const showNumber = cell.isRevealed && !cell.isMine && cell.adjacentMines > 0;

  return (
    <button
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      disabled={isGameOver && !showMine}
      className={cn(
        'w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center font-mono font-bold text-sm sm:text-base',
        'border border-border/50 rounded-sm transition-all duration-150',
        'focus:outline-none focus:ring-1 focus:ring-primary/50',
        cell.isRevealed
          ? 'bg-cell-revealed'
          : 'bg-cell-hidden hover:bg-cell-hover active:scale-95',
        showMine && 'animate-explode bg-mine',
        cell.isRevealed && !cell.isMine && 'animate-reveal',
        cell.isFlagged && 'animate-flag'
      )}
    >
      {cell.isFlagged && !cell.isRevealed && (
        <Flag className="w-4 h-4 text-flag" fill="currentColor" />
      )}
      {showMine && (
        <Bomb className="w-4 h-4 text-foreground" />
      )}
      {showNumber && (
        <span className={cn(numberColors[cell.adjacentMines], 'drop-shadow-sm')}>
          {cell.adjacentMines}
        </span>
      )}
    </button>
  );
});

Cell.displayName = 'Cell';
