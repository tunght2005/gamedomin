import { Bomb, Play, BookOpen, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';

interface GameMenuProps {
  onPlay: () => void;
  onInstructions: () => void;
  onLeaderboard: () => void;
}

export const GameMenu = ({ onPlay, onInstructions, onLeaderboard }: GameMenuProps) => {
  return (
    <div className="min-h-screen game-container flex flex-col items-center justify-center p-4 gap-8 relative">
      {/* Theme Toggle */}
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      {/* Logo & Title */}
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <div className="relative">
          <Bomb className="w-20 h-20 text-primary animate-pulse" />
          <div className="absolute inset-0 w-20 h-20 bg-primary/20 blur-xl rounded-full" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Dò Mìn
        </h1>
        <p className="text-muted-foreground text-sm">
          Trò chơi kinh điển
        </p>
      </div>

      {/* Menu Buttons */}
      <div className="flex flex-col gap-4 w-full max-w-xs animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <Button
          onClick={onPlay}
          size="lg"
          className="w-full h-14 text-lg gap-3 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
        >
          <Play className="w-6 h-6" />
          Chơi ngay
        </Button>

        <Button
          onClick={onInstructions}
          variant="outline"
          size="lg"
          className="w-full h-14 text-lg gap-3 border-border/50 hover:bg-muted/50 transition-all"
        >
          <BookOpen className="w-6 h-6" />
          Hướng dẫn
        </Button>

        <Button
          onClick={onLeaderboard}
          variant="outline"
          size="lg"
          className="w-full h-14 text-lg gap-3 border-border/50 hover:bg-muted/50 transition-all"
        >
          <Trophy className="w-6 h-6" />
          Bảng thành tích
        </Button>
      </div>

      {/* Footer */}
      <p className="text-muted-foreground text-xs mt-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        © 2024 Minesweeper Game
      </p>
    </div>
  );
};
