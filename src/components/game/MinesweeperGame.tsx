import { useState, useEffect, useRef } from 'react';
import { useMinesweeper, Difficulty } from '@/hooks/useMinesweeper';
import { useHighScores } from '@/hooks/useHighScores';
import { useGameSounds } from '@/hooks/useGameSounds';
import { useConfetti } from '@/hooks/useConfetti';
import { GameBoard } from './GameBoard';
import { GameHeader } from './GameHeader';
import { GameMenu } from './GameMenu';
import { InstructionsDialog } from './InstructionsDialog';
import { LeaderboardDialog } from './LeaderboardDialog';
import { WinDialog } from './WinDialog';
import { Bomb, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';

type GameScreen = 'menu' | 'playing';

export const MinesweeperGame = () => {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [showInstructions, setShowInstructions] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showWinDialog, setShowWinDialog] = useState(false);
  const [winTime, setWinTime] = useState(0);
  const prevGameState = useRef<string>('idle');

  const { addScore, isNewHighScore } = useHighScores();
  const { playClick, playFlag, playWin, playLose } = useGameSounds();
  const { fireConfetti } = useConfetti();

  const {
    grid,
    gameState,
    flagCount,
    mineCount,
    time,
    hintsRemaining,
    maxHints,
    handleCellClick,
    handleCellRightClick,
    resetGame,
    useHint,
  } = useMinesweeper(difficulty);

  // Play sounds and effects on game state changes
  useEffect(() => {
    if (prevGameState.current !== gameState) {
      if (gameState === 'won') {
        playWin();
        fireConfetti();
      } else if (gameState === 'lost') {
        playLose();
      }
      prevGameState.current = gameState;
    }
  }, [gameState, playWin, playLose, fireConfetti]);

  const handleCellClickWithSound = (row: number, col: number) => {
    playClick();
    handleCellClick(row, col);
  };

  const handleCellRightClickWithSound = (row: number, col: number) => {
    playFlag();
    handleCellRightClick(row, col);
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
  };

  const handlePlay = () => {
    resetGame();
    setScreen('playing');
  };

  const handleBackToMenu = () => {
    setScreen('menu');
  };

  // Check for win and show dialog
  const handleGameWin = () => {
    if (gameState === 'won' && !showWinDialog) {
      setWinTime(time);
      setShowWinDialog(true);
    }
  };

  // Effect to detect win
  if (gameState === 'won' && !showWinDialog) {
    setTimeout(handleGameWin, 500);
  }

  const handleSaveScore = (name: string) => {
    addScore(difficulty, winTime, name);
    setShowWinDialog(false);
  };

  const handlePlayAgain = () => {
    setShowWinDialog(false);
    resetGame();
  };

  const handleWinDialogMenu = () => {
    setShowWinDialog(false);
    setScreen('menu');
  };

  if (screen === 'menu') {
    return (
      <>
        <GameMenu
          onPlay={handlePlay}
          onInstructions={() => setShowInstructions(true)}
          onLeaderboard={() => setShowLeaderboard(true)}
        />
        <InstructionsDialog
          open={showInstructions}
          onOpenChange={setShowInstructions}
        />
        <LeaderboardDialog
          open={showLeaderboard}
          onOpenChange={setShowLeaderboard}
        />
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen game-container flex flex-col items-center justify-center p-4 gap-6">
        {/* Back Button & Title */}
        <div className="flex items-center gap-3 mb-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBackToMenu}
            className="hover:bg-muted/50"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Bomb className="w-8 h-8 text-primary" />
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Dò Mìn
          </h1>
          <Bomb className="w-8 h-8 text-primary" />
          <ThemeToggle />
        </div>

        {/* Header with controls */}
        <GameHeader
          flagCount={flagCount}
          mineCount={mineCount}
          time={time}
          gameState={gameState}
          difficulty={difficulty}
          hintsRemaining={hintsRemaining}
          maxHints={maxHints}
          onReset={resetGame}
          onDifficultyChange={handleDifficultyChange}
          onUseHint={useHint}
        />

        {/* Game board */}
        <div className="overflow-auto max-w-full">
          <GameBoard
            grid={grid}
            gameState={gameState}
            onCellClick={handleCellClickWithSound}
            onCellRightClick={handleCellRightClickWithSound}
          />
        </div>

        {/* Footer */}
        <p className="text-muted-foreground text-xs mt-4">
          Bấm chuột trái để mở ô • Bấm chuột phải để cắm cờ
        </p>
      </div>

      {/* Win Dialog */}
      <WinDialog
        open={showWinDialog}
        onOpenChange={setShowWinDialog}
        time={winTime}
        difficulty={difficulty}
        isNewHighScore={isNewHighScore(difficulty, winTime)}
        onSaveScore={handleSaveScore}
        onPlayAgain={handlePlayAgain}
        onMenu={handleWinDialogMenu}
      />
    </>
  );
};
