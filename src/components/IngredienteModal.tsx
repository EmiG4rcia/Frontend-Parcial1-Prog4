// ============================================================
// INGREDIENTE MODAL COMPONENT
// ============================================================

import { useState, useEffect } from "react";
import type { Ingrediente, IngredienteCreate } from "../types/ingrediente";

interface Props {
  isOpen: boolean;
  ingredienteEditando: Ingrediente | null;
  onClose: () => void;
  onSubmit: (data: IngredienteCreate) => void;
}

export default function IngredienteModal({
  isOpen,
  ingredienteEditando,
  onClose,
  onSubmit,
}: Props) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [esAlergeno, setEsAlergeno] = useState(false);

  useEffect(() => {
    if (ingredienteEditando) {
      setNombre(ingredienteEditando.nombre);
      setDescripcion(ingredienteEditando.descripcion ?? "");
      setEsAlergeno(ingredienteEditando.es_alergeno);
    } else {
      setNombre("");
      setDescripcion("");
      setEsAlergeno(false);
    }
  }, [ingredienteEditando, isOpen]);

  if (!isOpen) return null;

  function handleSubmit() {
    if (!nombre.trim()) return;
    onSubmit({
      nombre: nombre.trim(),
      descripcion: descripcion.trim() || undefined,
      es_alergeno: esAlergeno,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          {ingredienteEditando ? "Editar Ingrediente" : "Nuevo Ingrediente"}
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
              placeholder="Ej: Mozzarella"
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
              placeholder="Ej: Queso mozzarella fresco"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="esAlergeno"
              checked={esAlergeno}
              onChange={(e) => setEsAlergeno(e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="esAlergeno" className="text-sm font-medium text-gray-700">
              Es alérgeno
            </label>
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