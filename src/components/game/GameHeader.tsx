import { Flag, Timer, RotateCcw, Trophy, Skull, Lightbulb } from 'lucide-react';
import { GameState, Difficulty } from '@/hooks/useMinesweeper';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface GameHeaderProps {
  flagCount: number;
  mineCount: number;
  time: number;
  gameState: GameState;
  difficulty: Difficulty;
  hintsRemaining: number;
  maxHints: number;
  onReset: () => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onUseHint: () => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const difficulties: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Dễ' },
  { value: 'medium', label: 'Trung bình' },
  { value: 'hard', label: 'Khó' },
];

export const GameHeader = ({
  flagCount,
  mineCount,
  time,
  gameState,
  difficulty,
  hintsRemaining,
  maxHints,
  onReset,
  onDifficultyChange,
  onUseHint,
}: GameHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-lg">
      {/* Difficulty selector */}
      <div className="flex justify-center gap-2">
        {difficulties.map((d) => (
          <Button
            key={d.value}
            variant={difficulty === d.value ? 'default' : 'secondary'}
            size="sm"
            onClick={() => onDifficultyChange(d.value)}
            className={cn(
              'font-medium transition-all',
              difficulty === d.value && 'animate-pulse-glow'
            )}
          >
            {d.label}
          </Button>
        ))}
      </div>

      {/* Stats bar */}
      <div className="flex items-center justify-between bg-card rounded-xl p-4 border border-border gap-3">
        {/* Mine counter */}
        <div className="flex items-center gap-2 text-flag">
          <Flag className="w-5 h-5" fill="currentColor" />
          <span className="font-mono font-bold text-lg">
            {mineCount - flagCount}
          </span>
        </div>

        {/* Hint button */}
        <Button
          variant="outline"
          size="sm"
          onClick={onUseHint}
          disabled={hintsRemaining <= 0 || gameState !== 'playing'}
          className={cn(
            'flex items-center gap-1.5 transition-all',
            hintsRemaining > 0 && gameState === 'playing' && 'text-yellow-500 border-yellow-500/50 hover:bg-yellow-500/10'
          )}
        >
          <Lightbulb className="w-4 h-4" />
          <span className="font-mono font-bold">{hintsRemaining}/{maxHints}</span>
        </Button>

        {/* Reset / Status button */}
        <Button
          variant="outline"
          size="lg"
          onClick={onReset}
          className={cn(
            'px-6 font-bold transition-all border-2',
            gameState === 'won' && 'border-primary text-primary hover:bg-primary/10',
            gameState === 'lost' && 'border-destructive text-destructive hover:bg-destructive/10'
          )}
        >
          {gameState === 'won' ? (
            <>
              <Trophy className="w-5 h-5 mr-2" />
              Thắng!
            </>
          ) : gameState === 'lost' ? (
            <>
              <Skull className="w-5 h-5 mr-2" />
              Thua!
            </>
          ) : (
            <>
              <RotateCcw className="w-5 h-5 mr-2" />
              Chơi lại
            </>
          )}
        </Button>

        {/* Timer */}
        <div className="flex items-center gap-2 text-muted-foreground">
          <Timer className="w-5 h-5" />
          <span className="font-mono font-bold text-lg">
            {formatTime(time)}
          </span>
        </div>
      </div>

      {/* Game state message */}
      {gameState === 'idle' && (
        <p className="text-center text-muted-foreground text-sm">
          Click vào ô bất kỳ để bắt đầu • Click phải để cắm cờ
        </p>
      )}
    </div>
  );
};
