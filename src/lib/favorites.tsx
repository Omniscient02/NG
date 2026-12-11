import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * 💚 Избранное и «недавно смотрели».
 *
 * Избранное сохраняется в памяти телефона (AsyncStorage) —
 * закроешь приложение, откроешь снова, а сердечки на месте.
 * «Недавно смотрели» живёт, только пока приложение открыто.
 */
const STORAGE_KEY = "natureguard:favorites";

type FavoritesValue = {
  favorites: string[]; // id растений
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  recent: string[];
  markViewed: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);

  // При запуске достаём сохранённое избранное.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (saved) setFavorites(JSON.parse(saved) as string[]);
      })
      .catch(() => {});
  }, []);

  function toggleFavorite(id: string) {
    setFavorites((list) => {
      const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }

  function markViewed(id: string) {
    // Новое — в начало, без повторов, не больше трёх.
    setRecent((list) => [id, ...list.filter((item) => item !== id)].slice(0, 3));
  }

  const value: FavoritesValue = {
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite,
    recent,
    markViewed,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

/** Достать избранное в любом экране: const { favorites, toggleFavorite } = useFavorites(); */
export function useFavorites(): FavoritesValue {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error("useFavorites нужно использовать внутри FavoritesProvider");
  return value;
}
