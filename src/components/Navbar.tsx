// ============================================================
// NAVBAR COMPONENT
// ============================================================
// Barra de navegación principal de la aplicación.
// Usa react-router-dom Link para navegar sin recargar la página
// — esto es lo que hace que sea una SPA (Single Page Application).
// ============================================================

import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  // useLocation nos da la ruta actual para resaltar el link activo
  const location = useLocation();

  const links = [
    { to: "/", label: "Categorías" },
    { to: "/ingredientes", label: "Ingredientes" },
    { to: "/productos", label: "Productos" },
  ];

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-wide">
          🍕 Catálogo de Productos
        </h1>
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium hover:text-blue-200 transition-colors ${
                location.pathname === link.to
                  ? "underline text-white"
                  : "text-blue-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}