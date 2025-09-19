// hooks/useUserTheme.ts
import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

// import { THEMES } from "../constants/themes";
import { THEMES } from "@/constants/colors";
import { db } from "@/lib/database";

export function useUserTheme(userId: string | null) {
  const [theme, setTheme] = useState(THEMES.forest); // fallback por defecto

  useEffect(() => {
    if (!userId) return;

    const unsubscribe = onSnapshot(doc(db, "users", userId), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const userTheme = data?.theme;

        if (userTheme && THEMES[userTheme as keyof typeof THEMES]) {
          setTheme(THEMES[userTheme as keyof typeof THEMES]);
        }
      }
    });

    return () => unsubscribe();
  }, [userId]);

  return theme;
}
