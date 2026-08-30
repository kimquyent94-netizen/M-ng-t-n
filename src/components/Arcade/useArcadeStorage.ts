import { useState, useEffect, useCallback } from 'react';
import { GameId, ARCADE_GAMES_CATALOG } from './types';
import { playCoinSound, playUnlockSound } from '../../utils/audio';

const STORAGE_KEY_COINS = 'mongtan_arcade_coins_v1';
const STORAGE_KEY_UNLOCKED = 'mongtan_arcade_unlocked_v1';

export function useArcadeStorage(soundEnabled: boolean = true) {
  // Coins balance
  const [coins, setCoins] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COINS);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        return isNaN(parsed) ? 100 : parsed;
      }
    } catch {}
    return 100; // Starting gift
  });

  // Unlocked games list
  const [unlockedGames, setUnlockedGames] = useState<GameId[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_UNLOCKED);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.includes('goose-hunt')) {
          return parsed;
        }
      }
    } catch {}
    return ['goose-hunt']; // Default unlocked
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COINS, coins.toString());
    } catch {}
  }, [coins]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_UNLOCKED, JSON.stringify(unlockedGames));
    } catch {}
  }, [unlockedGames]);

  // Add coins (e.g. from cooking good dishes, catching golden geese)
  const addCoins = useCallback((amount: number) => {
    if (amount <= 0) return;
    setCoins(prev => {
      const updated = prev + amount;
      return updated;
    });
    playCoinSound(soundEnabled);
  }, [soundEnabled]);

  // Check if a game is unlocked
  const isGameUnlocked = useCallback((gameId: GameId): boolean => {
    if (gameId === 'goose-hunt') return true;
    return unlockedGames.includes(gameId);
  }, [unlockedGames]);

  // Unlock a game using coins
  const unlockGame = useCallback((gameId: GameId): { success: boolean; message: string } => {
    if (unlockedGames.includes(gameId)) {
      return { success: true, message: 'Trò chơi này đã được mở khóa trước đó!' };
    }

    const gameInfo = ARCADE_GAMES_CATALOG.find(g => g.id === gameId);
    if (!gameInfo) {
      return { success: false, message: 'Không tìm thấy trò chơi!' };
    }

    if (coins < gameInfo.cost) {
      return { 
        success: false, 
        message: `Bạn chưa đủ Xu! Cần ${gameInfo.cost} Xu (Hiện có ${coins} Xu). Hãy săn ngỗng và nấu ăn trong Ngỗng Quán để kiếm thêm Xu nhé!` 
      };
    }

    // Deduct coins & unlock
    setCoins(prev => prev - gameInfo.cost);
    setUnlockedGames(prev => [...prev, gameId]);
    playUnlockSound(soundEnabled);

    return { 
      success: true, 
      message: `Chúc mừng bạn đã mở khóa thành công "${gameInfo.title}"!` 
    };
  }, [coins, unlockedGames, soundEnabled]);

  return {
    coins,
    unlockedGames,
    addCoins,
    isGameUnlocked,
    unlockGame
  };
}
