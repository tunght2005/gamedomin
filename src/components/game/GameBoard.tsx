import { CellState, GameState } from '@/hooks/useMinesweeper';
import { Cell } from './Cell';

interface GameBoardProps {
  grid: CellState[][];
  gameState: GameState;
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number) => void;
}

export const GameBoard = ({ grid, gameState, onCellClick, onCellRightClick }: GameBoardProps) => {
  return (
    <div className="inline-block p-3 sm:p-4 bg-card rounded-xl border border-border shadow-2xl">
      <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${grid[0]?.length || 0}, 1fr)` }}>
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
              gameState={gameState}
              onClick={onCellClick}
              onRightClick={onCellRightClick}
            />
          ))
        )}
      </div>
    </div>
  );
};
