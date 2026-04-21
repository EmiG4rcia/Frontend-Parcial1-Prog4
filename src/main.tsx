// ============================================================
// MAIN.TSX - Punto de entrada del frontend
// ============================================================
// QueryClientProvider — envuelve toda la app con TanStack Query.
//   Permite que cualquier componente use useQuery y useMutation.
// QueryClient — instancia central que maneja la caché de queries.
// StrictMode — ayuda a detectar errores en desarrollo.
// ============================================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import AppRouter from "./router/index";

// Instancia del cliente de caché de TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Reintenta 1 vez si falla antes de mostrar error
      retry: 1,
      // Considera los datos frescos por 30 segundos
      staleTime: 30000,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* QueryClientProvider hace que queryClient esté disponible
        en todos los componentes hijos de la app */}
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  </StrictMode>
);