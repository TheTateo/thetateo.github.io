import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Redirige vers /admin/login tant que l'utilisateur n'est pas connecté.
 * Tant que la session n'est pas vérifiée, on n'affiche rien : rediriger trop
 * tôt éjecterait un administrateur déjà connecté.
 */
export default function ProtectedRoute() {
  const { isAuthenticated, isReady } = useAuth();
  const location = useLocation();

  if (!isReady) return null;

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
