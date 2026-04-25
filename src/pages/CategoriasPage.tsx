

/**
 * Tabla con árbol colapsable de categorías.
// Cada fila puede expandirse para mostrar sus hijos.
// Estado expandedIds controla qué nodos están abiertos.
// Solo se cargan las raíces inicialmente — los hijos
// se cargan bajo demanda al expandir cada nodo.

 */


import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCategoriasRaices,
  getCategoriaHijos,
  createCategoria,
  updateCategoria,
  deleteCategoria,
} from "../api/categoriaApi";
import type { Categoria, CategoriaCreate } from "../types/categoria";
import CategoriaModal from "../components/CategoriaModal";
import axios from "axios";

// COMPONENTE: CategoriaImagen

function CategoriaImagen({ src, alt }: { src: string | null; alt: string }) {
  const [error, setError] = useState(false);
  if (!src || error) {
    return (
      <div className="w-10 h-10 bg-gray-100 rounded-md border flex items-center justify-center text-gray-400 text-xs">
        Sin img
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className="w-10 h-10 object-cover rounded-md border"
      onError={() => setError(true)}
    />
  );
}

// COMPONENTE: CategoriaFila
// Renderiza una fila del árbol con botón de expansión.
// Se llama recursivamente para renderizar los hijos.
interface CategoriaFilaProps {
  categoria: Categoria;
  level: number;
  onEditar: (categoria: Categoria) => void;
  onEliminar: (id: number) => void;
  onAgregarHijo: (padre: Categoria) => void;
}

function CategoriaFila({
  categoria,
  level,
  onEditar,
  onEliminar,
  onAgregarHijo,
}: CategoriaFilaProps) {
  const [expandido, setExpandido] = useState(false);

  // Query de hijos — solo se ejecuta cuando el nodo está expandido
  const { data: hijos, isLoading: cargandoHijos } = useQuery({
    queryKey: ["categoria-hijos", categoria.id],
    queryFn: () => getCategoriaHijos(categoria.id),
    enabled: expandido,
  });

  const tieneHijos = hijos && hijos.length > 0;
  const indentacion = level * 24; // 24px por nivel

  return (
    <>
      <tr className="border-b hover:bg-gray-50">
        {/* Imagen */}
        <td className="px-4 py-3">
          <CategoriaImagen src={categoria.imagen_url} alt={categoria.nombre} />
        </td>

        {/* Nombre con indentación y botón expandir */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-2" style={{ paddingLeft: `${indentacion}px` }}>
            <button
              onClick={() => setExpandido(!expandido)}
              className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 flex-shrink-0"
            >
              {cargandoHijos ? (
                <span className="text-xs">...</span>
              ) : expandido ? (
                <span>▼</span>
              ) : (
                <span>▶</span>
              )}
            </button>
            <span className="font-medium text-gray-800">{categoria.nombre}</span>
            {level > 0 && (
              <span className="text-xs text-gray-400 ml-1">
                (nivel {level})
              </span>
            )}
          </div>
        </td>

        {/* Descripción */}
        <td className="px-4 py-3 text-gray-600 text-sm">
          {categoria.descripcion ?? "—"}
        </td>

        {/* Acciones */}
        <td className="px-4 py-3">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => onAgregarHijo(categoria)}
              className="text-green-600 hover:underline text-sm"
            >
              + Sub
            </button>
            <button
              onClick={() => onEditar(categoria)}
              className="text-blue-600 hover:underline text-sm"
            >
              Editar
            </button>
            <button
              onClick={() => onEliminar(categoria.id)}
              className="text-red-500 hover:underline text-sm"
            >
              Eliminar
            </button>
          </div>
        </td>
      </tr>

      {/* Hijos — se renderizan recursivamente cuando está expandido */}
      {expandido && hijos?.map((hijo) => (
        <CategoriaFila
          key={hijo.id}
          categoria={hijo}
          level={level + 1}
          onEditar={onEditar}
          onEliminar={onEliminar}
          onAgregarHijo={onAgregarHijo}
        />
      ))}

      {/* Mensaje si no tiene hijos */}
      {expandido && !cargandoHijos && (!hijos || hijos.length === 0) && (
        <tr className="border-b bg-gray-50">
          <td colSpan={4}>
            <div
              className="py-2 text-gray-400 text-xs italic"
              style={{ paddingLeft: `${indentacion + 48}px` }}
            >
              Sin subcategorías
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

// PAGE: CategoriasPage
export default function CategoriasPage() {
  const [errorMsg, setErrorMsg] = useState("");
  const queryClient = useQueryClient();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [categoriaEditando, setCategoriaEditando] = useState<Categoria | null>(null);
  const [padrePreseleccionado, setPadrePreseleccionado] = useState<number | null>(null);

  // Solo cargamos las raíces inicialmente
  const {
    data: raices,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["categorias-raices"],
    queryFn: getCategoriasRaices,
  });

  const crearMutation = useMutation({
    mutationFn: createCategoria,
    onSuccess: () => {
      // Invalida raíces y todos los hijos cacheados
      queryClient.invalidateQueries({ queryKey: ["categorias-raices"] });
      queryClient.invalidateQueries({ queryKey: ["categoria-hijos"] });
      queryClient.invalidateQueries({ queryKey: ["categorias-con-nivel"] });
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
    onError: (error: any) => {
      const mensaje = error?.response?.data?.detail ?? "Error al crear la categoría.";
      setErrorMsg(mensaje);
    }
  });

  const actualizarMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CategoriaCreate }) =>
      updateCategoria(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias-raices"] });
      queryClient.invalidateQueries({ queryKey: ["categoria-hijos"] });
      queryClient.invalidateQueries({ queryKey: ["categorias-con-nivel"] });
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
    onError: (error: any) => {
      const mensaje = error?.response?.data?.detail ?? "Error al actualizar la categoría.";
      setErrorMsg(mensaje);
    }
  });

  const eliminarMutation = useMutation({
    mutationFn: deleteCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias-raices"] });
      queryClient.invalidateQueries({ queryKey: ["categoria-hijos"] });
      queryClient.invalidateQueries({ queryKey: ["categorias-con-nivel"] });
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
    onError: (error: any) => {
      const mensaje = error?.response?.data?.detail ?? "Error al eliminar la categoría.";
      setErrorMsg(mensaje);
    }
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
    setPadrePreseleccionado(null);
    setModalAbierto(true);
  }

  function handleNueva() {
    setCategoriaEditando(null);
    setPadrePreseleccionado(null);
    setModalAbierto(true);
  }

  function handleAgregarHijo(padre: Categoria) {
    // Abre el modal con el padre preseleccionado
    setCategoriaEditando(null);
    setPadrePreseleccionado(padre.id);
    setModalAbierto(true);
  }

  function handleEliminar(id: number) {
    if (confirm("¿Estás seguro? Se eliminarán también todas las subcategorías.")) {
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
      <p className="text-red-500">Error al cargar las categorías.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4">
      {errorMsg && (
  <div className="mb-4 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-md flex justify-between items-center">
    <span className="text-sm">{errorMsg}</span>
    <button
      onClick={() => setErrorMsg("")}
      className="text-red-500 hover:text-red-700 font-bold ml-4"
    >
      ×
    </button>
  </div>
)}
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
                <th className="px-4 py-3">Imagen</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Descripción</th>
                <th className="px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {raices?.map((categoria) => (
                <CategoriaFila
                  key={categoria.id}
                  categoria={categoria}
                  level={0}
                  onEditar={handleEditar}
                  onEliminar={handleEliminar}
                  onAgregarHijo={handleAgregarHijo}
                />
              ))}
              {raices?.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-gray-400">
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
        padrePreseleccionado={padrePreseleccionado}
        onClose={() => setModalAbierto(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}