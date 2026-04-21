// ============================================================
// CATEGORIAS PAGE
// ============================================================
// Página principal de Categorías.
// useQuery — TanStack Query para leer datos del backend.
// useMutation — TanStack Query para escribir datos.
// useState — controla el modal y la categoría en edición
// CategoriaImagen — componente local para manejar el fallback
//   de imágenes rotas usando estado React en lugar de onError DOM
// ============================================================

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCategorias,
  createCategoria,
  updateCategoria,
  deleteCategoria,
} from "../api/categoriaApi";
import type { Categoria, CategoriaCreate } from "../types/categoria";
import CategoriaModal from "../components/CategoriaModal";

// ============================================================
// COMPONENTE LOCAL: CategoriaImagen
// ============================================================
// Maneja el fallback de imágenes rotas usando estado React.
// Cuando la imagen falla en cargar, setError(true) hace que
// el componente renderice el placeholder en su lugar.
// ============================================================
function CategoriaImagen({ src, alt }: { src: string | null; alt: string }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div className="w-12 h-12 bg-gray-100 rounded-md border flex items-center justify-center text-gray-400 text-xs">
        Sin img
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-12 h-12 object-cover rounded-md border"
      onError={() => setError(true)}
    />
  );
}

export default function CategoriasPage() {
  const queryClient = useQueryClient();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [categoriaEditando, setCategoriaEditando] = useState<Categoria | null>(null);

  const {
    data: categorias,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["categorias"],
    queryFn: getCategorias,
  });

  const crearMutation = useMutation({
    mutationFn: createCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
  });

  const actualizarMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CategoriaCreate }) =>
      updateCategoria(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: deleteCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
  });

  function handleSubmit(data: CategoriaCreate) {
    if (categoriaEditando) {
      actualizarMutation.mutate({ id: categoriaEditando.id, data });
    } else {
      crearMutation.mutate(data);
    }
  }

  function handleEditar(categoria: Categoria) {
    setCategoriaEditando(categoria);
    setModalAbierto(true);
  }

  function handleNueva() {
    setCategoriaEditando(null);
    setModalAbierto(true);
  }

  function handleEliminar(id: number) {
    if (confirm("¿Estás seguro de eliminar esta categoría?")) {
      eliminarMutation.mutate(id);
    }
  }

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500">Cargando categorías...</p>
    </div>
  );

  if (isError) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-500">Error al cargar las categorías. Verificá que el backend esté corriendo.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Categorías</h2>
          <button
            onClick={handleNueva}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm font-medium"
          >
            + Nueva Categoría
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Imagen</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Descripción</th>
                <th className="px-4 py-3">Categoría Padre</th>
                <th className="px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categorias?.map((categoria) => (
                <tr key={categoria.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{categoria.id}</td>
                  <td className="px-4 py-3">
                    <CategoriaImagen
                      src={categoria.imagen_url}
                      alt={categoria.nombre}
                    />
                  </td>
                  <td className="px-4 py-3 font-medium">{categoria.nombre}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {categoria.descripcion ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {categoria.parent_id ? `ID: ${categoria.parent_id}` : "Raíz"}
                  </td>
                  <td className="px-4 py-3 flex gap-3">
                    <button
                      onClick={() => handleEditar(categoria)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(categoria.id)}
                      className="text-red-500 hover:underline text-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
              {categorias?.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                    No hay categorías registradas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CategoriaModal
        isOpen={modalAbierto}
        categoriaEditando={categoriaEditando}
        onClose={() => setModalAbierto(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}