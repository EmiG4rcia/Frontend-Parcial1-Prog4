// ============================================================
// CATEGORIA MODAL COMPONENT
// ============================================================
// Formulario de alta y edición dentro de un modal.
// Props tipadas con TypeScript interface.
// useState controla los campos del formulario localmente.
// useEffect sincroniza los campos cuando se edita una categoría.
// onSubmit llama a la función del padre (CategoriasPage)
// que ejecuta la mutación al backend.
// ============================================================

import { useState, useEffect } from "react";
import type { Categoria, CategoriaCreate } from "../types/categoria";

// Interface que define las props del componente — tipado estricto
interface Props {
  isOpen: boolean;
  categoriaEditando: Categoria | null;
  onClose: () => void;
  onSubmit: (data: CategoriaCreate) => void;
}

export default function CategoriaModal({
  isOpen,
  categoriaEditando,
  onClose,
  onSubmit,
}: Props) {
  // useState para cada campo del formulario
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagenUrl, setImagenUrl] = useState("");

  // useEffect sincroniza el formulario cuando se abre para editar
  // Si categoriaEditando es null, limpia el formulario (modo crear)
  useEffect(() => {
    if (categoriaEditando) {
      setNombre(categoriaEditando.nombre);
      setDescripcion(categoriaEditando.descripcion ?? "");
      setImagenUrl(categoriaEditando.imagen_url ?? "");
    } else {
      setNombre("");
      setDescripcion("");
      setImagenUrl("");
    }
  }, [categoriaEditando, isOpen]);

  // Si el modal no está abierto, no renderiza nada
  if (!isOpen) return null;

  function handleSubmit() {
    if (!nombre.trim()) return;
    onSubmit({
      nombre: nombre.trim(),
      descripcion: descripcion.trim() || undefined,
      imagen_url: imagenUrl.trim() || undefined,
    });
    onClose();
  }

  return (
    // Overlay oscuro detrás del modal
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          {categoriaEditando ? "Editar Categoría" : "Nueva Categoría"}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: Pizzas"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <input
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: Pizzas artesanales con masa fresca"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL de imagen
            </label>
            <input
              type="text"
              value={imagenUrl}
              onChange={(e) => setImagenUrl(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/imagen.jpg"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}