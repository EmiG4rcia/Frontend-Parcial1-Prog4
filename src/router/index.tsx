// ============================================================
// ROUTER
// ============================================================
// Configura la navegación de la SPA con react-router-dom.
// BrowserRouter — usa la API de historial del navegador
//   para navegación sin recargas de página.
// Routes — contenedor de todas las rutas
// Route — define una ruta con su path y componente
// path="/productos/:id" — ruta dinámica. El :id es un
//   parámetro que se puede leer con useParams() en el componente.
// ============================================================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import CategoriasPage from "../pages/CategoriasPage";
import IngredientesPage from "../pages/IngredientesPage";
import ProductosPage from "../pages/ProductosPage";
import ProductoDetailPage from "../pages/ProductoDetailPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      {/* Navbar se muestra en todas las rutas */}
      <Navbar />
      <div className="min-h-screen bg-gray-100 pb-8">
        <Routes>
          {/* Ruta raíz → Categorías */}
          <Route path="/" element={<CategoriasPage />} />

          {/* Ingredientes */}
          <Route path="/ingredientes" element={<IngredientesPage />} />

          {/* Productos — listado */}
          <Route path="/productos" element={<ProductosPage />} />

          {/* Ruta dinámica — detalle de un producto por ID */}
          {/* El :id se extrae con useParams() en ProductoDetailPage */}
          <Route path="/productos/:id" element={<ProductoDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}