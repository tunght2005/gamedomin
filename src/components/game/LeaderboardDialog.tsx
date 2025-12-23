import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, Clock, Calendar, User, Trash2 } from 'lucide-react';
import { Difficulty } from '@/hooks/useMinesweeper';
import { useHighScores } from '@/hooks/useHighScores';
import { cn } from '@/lib/utils';

interface LeaderboardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó',
};

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'text-green-400',
  medium: 'text-yellow-400',
  hard: 'text-red-400',
};

export const LeaderboardDialog = ({ open, onOpenChange }: LeaderboardDialogProps) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy');
  const { getScoresByDifficulty, clearScores } = useHighScores();

  const scores = getScoresByDifficulty(selectedDifficulty);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            Bảng thành tích
          </DialogTitle>
        </DialogHeader>

        {/* Difficulty Tabs */}
        <div className="flex gap-2">
          {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
            <Button
              key={diff}
              variant={selectedDifficulty === diff ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedDifficulty(diff)}
              className={cn(
                'flex-1 text-xs',
                selectedDifficulty === diff && 'bg-primary text-primary-foreground'
              )}
            >
              {DIFFICULTY_LABELS[diff]}
            </Button>
          ))}
        </div>

        {/* Scores List */}
        <div className="space-y-2 min-h-[200px]">
          {scores.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[200px] text-muted-foreground">
              <Trophy className="w-10 h-10 mb-2 opacity-30" />
              <p>Chưa có thành tích nào</p>
              <p className="text-xs">Hãy chơi và lập kỷ lục!</p>
            </div>
          ) : (
            scores.map((score, index) => (
              <div
                key={`${score.date}-${score.time}-${index}`}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-lg bg-muted/30',
                  index === 0 && 'bg-yellow-500/10 border border-yellow-500/20'
                )}
              >
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
                    index === 0 && 'bg-yellow-500 text-yellow-950',
                    index === 1 && 'bg-gray-400 text-gray-950',
                    index === 2 && 'bg-orange-600 text-orange-950',
                    index > 2 && 'bg-muted text-muted-foreground'
                  )}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <User className="w-3 h-3 text-muted-foreground" />
                    <span className="font-medium text-foreground text-sm">
                      {score.playerName}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTime(score.time)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {score.date}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Clear Button */}
        {scores.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearScores}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Xóa tất cả
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};
