import { useState, useEffect } from 'react';
import { Difficulty } from './useMinesweeper';

export interface HighScore {
  difficulty: Difficulty;
  time: number;
  date: string;
  playerName: string;
}

const STORAGE_KEY = 'minesweeper_highscores';
const MAX_SCORES_PER_DIFFICULTY = 5;

export const useHighScores = () => {
  const [highScores, setHighScores] = useState<HighScore[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setHighScores(JSON.parse(stored));
    }
  }, []);

  const addScore = (difficulty: Difficulty, time: number, playerName: string) => {
    const newScore: HighScore = {
      difficulty,
      time,
      date: new Date().toLocaleDateString('vi-VN'),
      playerName: playerName || 'Ẩn danh',
    };

    setHighScores((prev) => {
      const updated = [...prev, newScore]
        .filter((s) => s.difficulty === difficulty)
        .sort((a, b) => a.time - b.time)
        .slice(0, MAX_SCORES_PER_DIFFICULTY);

      const otherScores = prev.filter((s) => s.difficulty !== difficulty);
      const allScores = [...otherScores, ...updated];
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allScores));
      return allScores;
    });
  };

  const getScoresByDifficulty = (difficulty: Difficulty) => {
    return highScores
      .filter((s) => s.difficulty === difficulty)
      .sort((a, b) => a.time - b.time);
  };

  const isNewHighScore = (difficulty: Difficulty, time: number) => {
    const scores = getScoresByDifficulty(difficulty);
    if (scores.length < MAX_SCORES_PER_DIFFICULTY) return true;
    return time < scores[scores.length - 1].time;
  };

  const clearScores = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHighScores([]);
  };

  return {
    highScores,
    addScore,
    getScoresByDifficulty,
    isNewHighScore,
    clearScores,
  };
};
