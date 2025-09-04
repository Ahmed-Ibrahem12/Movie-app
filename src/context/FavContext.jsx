import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const FavContext = createContext(null);

export const FavProvider = ({ children }) => {
  // اقرأ من localStorage بشكل آمن جدًا
  const getStoredFilm = () => {
    try {
      const raw = localStorage.getItem("favoriteFilm");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : []; // لو مش Array رجّع []
    } catch (err) {
      console.error("Error parsing stored film:", err);
      return [];
    }
  };

  // Lazy init: React هينادي getStoredFilm مرة واحدة
  const [favFilm, setFavFilm] = useState(getStoredFilm);

  // خزّن أي تحديث بشكل طبيعي
  useEffect(() => {
    localStorage.setItem("favoriteFilm", JSON.stringify(favFilm));
  }, [favFilm]);

  const addToFavList = (film) => {
    setFavFilm((prev) => {
      const list = Array.isArray(prev) ? prev : []; // تأمين
      const exists = list.some((f) => f.id === film.id);

      if (exists) {
        toast.info("Film is already in favorites");
        return list; // رجّع نفس الليست
      }

      const next = [...list, film];
      toast.success("Film added to favorites");
      return next;
    });
  };

  const removeFromList = (filmId) => {
    setFavFilm((prev) => {
      const list = Array.isArray(prev) ? prev : []; // تأمين
      const next = list.filter((f) => f.id !== filmId);
      return next;
    });
    toast.success("Film removed from favorites");
  };

  const clearFav = () => {
    setFavFilm([]);
    toast.success("Favorites cleared");
  };

  return (
    <FavContext.Provider
      value={{
        favFilm,
        addToFavList,
        removeFromList,
        clearFav,
      }}
    >
      {children}
    </FavContext.Provider>
  );
};
