import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trophy, Clock, Star } from 'lucide-react';
import { Difficulty } from '@/hooks/useMinesweeper';

interface WinDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  time: number;
  difficulty: Difficulty;
  isNewHighScore: boolean;
  onSaveScore: (name: string) => void;
  onPlayAgain: () => void;
  onMenu: () => void;
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó',
};

export const WinDialog = ({
  open,
  onOpenChange,
  time,
  difficulty,
  isNewHighScore,
  onSaveScore,
  onPlayAgain,
  onMenu,
}: WinDialogProps) => {
  const [playerName, setPlayerName] = useState('');

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSave = () => {
    onSaveScore(playerName || 'Ẩn danh');
    setPlayerName('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground flex items-center justify-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Chiến thắng!
          </DialogTitle>
        </DialogHeader>

        <div className="text-center space-y-4">
          {isNewHighScore && (
            <div className="flex items-center justify-center gap-2 text-yellow-400 animate-pulse">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold">Kỷ lục mới!</span>
              <Star className="w-5 h-5 fill-current" />
            </div>
          )}

          <div className="bg-muted/30 p-4 rounded-lg space-y-2">
            <div className="flex items-center justify-center gap-2 text-2xl font-bold text-primary">
              <Clock className="w-6 h-6" />
              {formatTime(time)}
            </div>
            <p className="text-muted-foreground text-sm">
              Độ khó: {DIFFICULTY_LABELS[difficulty]}
            </p>
          </div>

          {isNewHighScore && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Nhập tên của bạn:</p>
              <Input
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Ẩn danh"
                className="text-center"
                maxLength={20}
              />
              <Button onClick={handleSave} className="w-full">
                Lưu thành tích
              </Button>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button onClick={onPlayAgain} variant="outline" className="flex-1">
              Chơi lại
            </Button>
            <Button onClick={onMenu} variant="outline" className="flex-1">
              Menu
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
