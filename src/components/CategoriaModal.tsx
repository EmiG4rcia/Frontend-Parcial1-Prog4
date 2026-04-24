

/**
 * Formulario de alta y edición de categorías.
/ Incluye dropdown indentado para seleccionar categoria padre.
/ useQuery carga todas las categorías con nivel para el dropdown.
/ El dropdown muestra indentación visual según el nivel:
/ nivel 0: "Hamburguesas"
/ nivel 1: "— De carne"
/ nivel 2: "— — Con Carne Sin Verdura"

 */

import {  useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type  { Categoria, CategoriaCreate }  from "../types/categoria";
import { getCategoriasConNivel  } from "../api/categoriaApi";

interface Props {
  isOpen: boolean;
  categoriaEditando: Categoria | null;
   padrePreseleccionado: number |  null;
  
   onClose: () => void;
  onSubmit: (data: CategoriaCreate) => void;
}

export default function CategoriaModal({
  isOpen,
  categoriaEditando,
  padrePreseleccionado,
  onClose,
  onSubmit,


}: Props) {
  const [nombre  ,  setNombre] = useState("");
   const [descripcion, setDescripcion] = useState("");

   const [imagenUrl, setImagenUrl] = useState("");
  const [parentId , setParentId]  = useState<number | null>(null);
  
 const [error,   setError] =  useState("");

  // Query para el dropdown de categorías padre
  const { data: categoriasConNivel } = useQuery({
    queryKey: ["categorias-con-nivel"],
    queryFn:  getCategoriasConNivel,
    enabled: isOpen,
  });

  useEffect(() => {
    if (categoriaEditando) {
       setNombre(categoriaEditando.nombre);
       setDescripcion(categoriaEditando.descripcion ?? "");
      setImagenUrl(categoriaEditando.imagen_url ?? "");
       setParentId(categoriaEditando.parent_id ?? null);

    }
     else {
      setNombre("");
       setDescripcion("");
      setImagenUrl("");
        setParentId(padrePreseleccionado);
    }
    setError("");
  }, [categoriaEditando, isOpen]);

  if (!isOpen) return null;

  function handleSubmit() {
    if (!nombre.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }
    setError("");
    onSubmit({
      nombre: nombre.trim(),
      descripcion: descripcion.trim() || undefined,
      imagen_url: imagenUrl.trim() || undefined,
      parent_id: parentId,
    });
    onClose();
  }

  // Genera la indentación visual según el nivel
  function getIndent(level: number): string {
    return "— ".repeat(level);
  }

  // Filtra la categoría que se está editando del dropdown
  // para evitar que una categoría sea su propio padre
  const opcionesPadre = categoriasConNivel?.filter(
    (c) => c.id !== categoriaEditando?.id
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
         
          {categoriaEditando ? "Editar Categoría" : "Nueva Categoría"}
        </h2>

        <div className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
               value={nombre}
              onChange={(e) => setNombre(e.target.value)}
             
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: Hamburguesas"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <input
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: Hamburguesas gourmet"
            />
          </div>

          {/* URL imagen */}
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

          {/* Categoría padre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría padre
            </label>
            <select
              value={parentId ?? ""}
              onChange={(e) =>
                setParentId(e.target.value ? Number(e.target.value) : null)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sin padre (categoría raíz)</option>
              {opcionesPadre?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {getIndent(cat.level)}{cat.nombre}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-1">
              Si no seleccionás un padre, será una categoría raíz.
            </p>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}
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