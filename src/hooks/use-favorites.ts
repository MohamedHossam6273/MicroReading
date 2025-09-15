'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'favoriteStories';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(FAVORITES_KEY);
      if (item) {
        setFavorites(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to parse favorites from localStorage', error);
      setFavorites([]);
    }
  }, []);

  const updateFavorites = (newFavorites: string[]) => {
    setFavorites(newFavorites);
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  };

  const addFavorite = useCallback(
    (storyId: string) => {
      if (!favorites.includes(storyId)) {
        updateFavorites([...favorites, storyId]);
      }
    },
    [favorites]
  );

  const removeFavorite = useCallback(
    (storyId: string) => {
      updateFavorites(favorites.filter((id) => id !== storyId));
    },
    [favorites]
  );

  const isFavorite = useCallback(
    (storyId: string) => {
      return favorites.includes(storyId);
    },
    [favorites]
  );

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
