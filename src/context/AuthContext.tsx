import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getSupabase } from "../lib/supabase"
/**
 * Protection de l'admin CÔTÉ NAVIGATEUR uniquement.
 *
 * - Le mot de passe n'est jamais écrit en clair : on compare son empreinte SHA-256
 *   avec VITE_ADMIN_PASSWORD_HASH (fichier .env.local).
 * - La session vit dans sessionStorage : elle disparaît à la fermeture de l'onglet.
 *
 * Limite : tout ce qui est dans le bundle front est lisible par un visiteur curieux.
 * C'est suffisant pour masquer l'admin, pas pour protéger une vraie base de données.
 * Avec un backend, on remplacera `login` par un appel serveur.
 */

const ADMIN_USER_ID = String(
import.meta.env.VITE_ADMIN_USER_ID ?? ""
).trim();

type AuthContextValue = {
  isAuthenticated: boolean;
  /**
   * false tant que la session Supabase n'a pas été vérifiée. Les pages
   * publiques n'attendent pas cet état ; seules les routes d'administration
   * doivent patienter avant de rediriger.
   */
  isReady: boolean;
  /** false si VITE_ADMIN_PASSWORD_HASH n'est pas défini : l'admin reste alors verrouillé. */
  isConfigured: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    void (async () => {
      let auth;
      try {
        ({ auth } = await getSupabase());
      } catch (error) {
        console.error("Session Supabase indisponible", error);
        if (active) setIsReady(true);
        return;
      }

      if (!active) return;

      // Vérifie s'il existe déjà une session Supabase
      auth.getSession().then(({ data, error }) => {
        if (!active) return;

        const userId = data.session?.user.id;
        setIsAuthenticated(
          !error && !!ADMIN_USER_ID && userId === ADMIN_USER_ID
        );
        setIsReady(true);
      }).catch((error: unknown) => {
        // Sans ce repli, une erreur inattendue laisserait l'admin sur un écran vide.
        console.error("Lecture de la session Supabase impossible", error);
        if (!active) return;
        setIsAuthenticated(false);
        setIsReady(true);
      });

      // Suit les connexions et déconnexions.
      const { data } = auth.onAuthStateChange((_event, session) => {
        if (!active) return;

        setIsAuthenticated(
          !!ADMIN_USER_ID && session?.user.id === ADMIN_USER_ID
        );
        setIsReady(true);
      });

      unsubscribe = () => data.subscription.unsubscribe();
    })();

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    if (!ADMIN_USER_ID) return false;

    let auth;
    try {
      ({ auth } = await getSupabase());
    } catch (error) {
      console.error("Connexion Supabase indisponible", error);
      return false;
    }

    const { data, error } = await auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return false;
    }

    // Seul le compte administrateur autorisé peut accéder à l'admin
    if (data.user.id !== ADMIN_USER_ID) {
      await auth.signOut();
      setIsAuthenticated(false);
      return false;
    }

    setIsAuthenticated(true);
    return true;
  },
  []
);

  const logout = useCallback(async (): Promise<void> => {
    try {
      const { auth } = await getSupabase();
      await auth.signOut();
    } catch (error) {
      // Réseau indisponible : on purge au moins la session locale, sinon le
      // jeton resterait dans le navigateur et la session reviendrait au reload.
      console.error("Déconnexion Supabase impossible", error);
      try {
        const { auth } = await getSupabase();
        await auth.signOut({ scope: "local" });
      } catch (localError) {
        console.error("Purge de la session locale impossible", localError);
      }
    }
    setIsAuthenticated(false);
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated,
      isReady,
      isConfigured: !!ADMIN_USER_ID,
      login,
      logout,
    }),
    [isAuthenticated, isReady, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans <AuthProvider>");
  }
  return context;
}
