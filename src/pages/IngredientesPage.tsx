// ============================================================
// INGREDIENTES PAGE
// ============================================================

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getIngredientes,
  createIngrediente,
  updateIngrediente,
  deleteIngrediente,
} from "../api/ingredienteApi";
import type { Ingrediente, IngredienteCreate } from "../types/ingrediente";
import IngredienteModal from "../components/IngredienteModal";

export default function IngredientesPage() {
  const queryClient = useQueryClient();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [ingredienteEditando, setIngredienteEditando] = useState<Ingrediente | null>(null);

  const {
    data: ingredientes,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ingredientes"],
    queryFn: getIngredientes,
  });

  const crearMutation = useMutation({
    mutationFn: createIngrediente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });

  const actualizarMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: IngredienteCreate }) =>
      updateIngrediente(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: deleteIngrediente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });

  function handleSubmit(data: IngredienteCreate) {
    if (ingredienteEditando) {
      actualizarMutation.mutate({ id: ingredienteEditando.id, data });
    } else {
      crearMutation.mutate(data);
    }
  }

  function handleEditar(ingrediente: Ingrediente) {
    setIngredienteEditando(ingrediente);
    setModalAbierto(true);
  }

  function handleNuevo() {
    setIngredienteEditando(null);
    setModalAbierto(true);
  }

  function handleEliminar(id: number) {
    if (confirm("¿Estás seguro de eliminar este ingrediente?")) {
      eliminarMutation.mutate(id);
    }
  }

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500">Cargando ingredientes...</p>
    </div>
  );

  if (isError) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-500">Error al cargar los ingredientes.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Ingredientes</h2>
          <button
            onClick={handleNuevo}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm font-medium"
          >
            + Nuevo Ingrediente
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Descripción</th>
                <th className="px-4 py-3">Alérgeno</th>
                <th className="px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ingredientes?.map((ingrediente) => (
                <tr key={ingrediente.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{ingrediente.id}</td>
                  <td className="px-4 py-3 font-medium">{ingrediente.nombre}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {ingrediente.descripcion ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    {ingrediente.es_alergeno ? (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                        ⚠ Alérgeno
                      </span>
                    ) : (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        No
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 flex gap-3">
                    <button
                      onClick={() => handleEditar(ingrediente)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(ingrediente.id)}
                      className="text-red-500 hover:underline text-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
              {ingredientes?.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    No hay ingredientes registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <IngredienteModal
        isOpen={modalAbierto}
        ingredienteEditando={ingredienteEditando}
        onClose={() => setModalAbierto(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}