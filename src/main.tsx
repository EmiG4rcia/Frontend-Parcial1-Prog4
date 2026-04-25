

// QueryClientProvider — envuelve toda la app con TanStack Quer y.
//   Permite que cualquier componente use useQuey y useMutation.
// QueryClient — instancia central que maneja la caché de queries.
// StrictMode — ayuda a detectar errores en desarroloo.


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css"; 
import AppRouter from "./router/index";

// Instancia de l clente de caché de TanStak Qury
const queryClient = new QueryClient({
 
  defaultOptions: {
    queries: {
      
    // Reintenta 1 vez si falla antes de mostrar error
      retry: 1,
      //  Considera los datos frescos por 30 segundos
      staleTime: 30000,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    
      {/* QueryClientProvidet hace que queryClent esté disponible
        en todos los componentes hijos de la app */}
    
    <QueryClientProvider client={queryClient}>
      <AppRouter />

    </QueryClientProvider>
  </StrictMode>
);