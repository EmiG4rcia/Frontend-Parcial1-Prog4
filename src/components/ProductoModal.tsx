



/**
 * Formulario de alta y edición de productos.
// Categoría: dropdown indentado con selección única obligatoria.
//   - Se debe seleccionar exactamente una categoría
//   - Esa categoría se convierte automáticamente en es_principal
// Ingredientes: checkboxes opcionales con flag es_removible.

 */


import {  useState, useEffect } from "react";
import { useQuery } from  "@tanstack/react-query";
import type { Producto,  ProductoCreate } from "../types/producto";
import  { getCategoriasConNivel  } from "../api/categoriaApi";
import { getIngredientes }  from "../api/ingredienteApi";
 import axios from "axios";

const API = "http://localhost:8000";

interface Props {
  isOpen: boolean;
  productoEditando: Producto | null;
  onClose: () => void;
  onSubmit: (
    data: ProductoCreate,
    categoriaId: number,
    ingredientes: Record<number, { checked: boolean, esRemovible: boolean }>
  ) => void;
}

export default function ProductoModal({
  isOpen,
  productoEditando,
  onClose,
  onSubmit,
}: Props) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precioBase, setPrecioBase] = useState(0);
  const [stockCantidad, setStockCantidad] = useState(0);
  const [disponible, setDisponible] = useState(true);
  const [imagenUrl, setImagenUrl] = useState("");
  const [categoriaId, setCategoriaId] = useState<number | null>(null);
  const [ingredientesSeleccionados, setIngredientesSeleccionados] = useState<Record<number, { checked: boolean, esRemovible: boolean }>>({});
  const [error, setError] = useState("");


  // Query de categorías con nivel para el dropdown indentado

  const { data: categoriasConNivel } = useQuery({
    queryKey: ["categorias-con-nivel"],
    queryFn: getCategoriasConNivel,
    enabled: isOpen,
  });


  // Query de ingredientes para los checkboxes
  const { data: todosIngredientes } = useQuery({
    queryKey: ["ingredientes"],
    queryFn: getIngredientes,
    enabled: isOpen,
  });

  useEffect(() => {
    if (!isOpen) return;

    if (productoEditando) {
      setNombre(productoEditando.nombre);
      setDescripcion(productoEditando.descripcion ?? "");
      setPrecioBase(productoEditando.precio_base);
      setStockCantidad(productoEditando.stock_cantidad);
      setDisponible(productoEditando.disponible);
      setImagenUrl(productoEditando.imagenes_url?.[0] ?? "");

      // Cargar vínculos existentes
  
  
      Promise.all([
        axios.get(`${API}/producto-categorias/producto/${productoEditando.id}`),
        axios.get(`${API}/producto-ingredientes/producto/${productoEditando.id}`),
      ]).then(([catRes, ingRes]) => {
        // Para edición, mostrar la categoría principal actual
        const principal = catRes.data.find((pc: any) => pc.es_principal);
        setCategoriaId(principal ? principal.categoria_id : null);

        const ingMap: Record<number, { checked: boolean; esRemovible: boolean }> = {};
        ingRes.data.forEach((pi: any) => {
          ingMap[pi.ingrediente_id] = { checked: true, esRemovible: pi.es_removible };
        });
        setIngredientesSeleccionados(ingMap);
      });
    } else {
      setNombre("");
      setDescripcion("");
      setPrecioBase(0);
      setStockCantidad(0);
      setDisponible(true);
      setImagenUrl("");
      setCategoriaId(null);
      setIngredientesSeleccionados({});
    }
    setError("");
  }, [productoEditando, isOpen]);

  if (!isOpen) return null;

  function handleIngredienteCheck(id: number, checked: boolean) {
    setIngredientesSeleccionados((prev) => ({
      ...prev,
      [id]: { checked, esRemovible: prev[id]?.esRemovible ?? false },
    }));
  }

  function handleIngredienteRemovible(id: number, esRemovible: boolean) {
    setIngredientesSeleccionados((prev) => ({
      ...prev,
      [id]: { ...prev[id], esRemovible },
    }));
  }

  function handleSubmit() {
    // Validación: categoría obligatoria
    if (!categoriaId) {
      setError("Debe seleccionar una categoría principal.");
      return;
    }
    if (!nombre.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }
    setError("");
    onSubmit(
      {
        nombre: nombre.trim(),
        descripcion: descripcion.trim() || undefined,
        precio_base: precioBase,
        imagenes_url: imagenUrl.trim() ? [imagenUrl.trim()] : [],
        stock_cantidad: stockCantidad,
        disponible,
      },
      categoriaId,
      ingredientesSeleccionados
    );
    onClose();
  }

  // Genera la indentación visual según el nivel
  function getIndent(level: number): string {
    return "— ".repeat(level);
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          {productoEditando ? "Editar Producto" : "Nuevo Producto"}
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
              placeholder="Ej: Pizza Margherita"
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
              placeholder="Ej: Pizza con tomate y mozzarella"
            />
          </div>

          {/* Precio base */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Precio base <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={precioBase}
              onChange={(e) => setPrecioBase(Number(e.target.value))}
              min={0}
              step={0.01}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock
            </label>
            <input
              type="number"
              value={stockCantidad}
              onChange={(e) => setStockCantidad(Number(e.target.value))}
              min={0}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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

          {/* Disponible */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="disponible"
              checked={disponible}
              onChange={(e) => setDisponible(e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="disponible" className="text-sm font-medium text-gray-700">
              Disponible
            </label>
          </div>

          {/* Categoría principal — obligatoria */}
          <div className="border-t pt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Categoría principal <span className="text-red-500">*</span>
            </label>
            <p className="text-xs text-gray-400 mb-2">
              Seleccioná la categoría más específica para este producto.
            </p>
            <select
              value={categoriaId ?? ""}
              onChange={(e) => setCategoriaId(e.target.value ? Number(e.target.value) : null)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Seleccionar categoría...</option>
              {categoriasConNivel?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {getIndent(cat.level)}{cat.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Ingredientes — opcionales */}
          <div className="border-t pt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Ingredientes
              <span className="text-gray-400 font-normal ml-2 text-xs">(opcional)</span>
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-2">
              {todosIngredientes?.map((ing) => (
                <div key={ing.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`ing-${ing.id}`}
                    checked={ingredientesSeleccionados[ing.id]?.checked ?? false}
                    onChange={(e) => handleIngredienteCheck(ing.id, e.target.checked)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <label htmlFor={`ing-${ing.id}`} className="text-sm text-gray-700 flex-1">
                    {ing.nombre}
                    {ing.es_alergeno && (
                      <span className="ml-2 text-xs text-red-500">⚠ Alérgeno</span>
                    )}
                  </label>
                  {ingredientesSeleccionados[ing.id]?.checked && (
                    <label className="flex items-center gap-1 text-xs text-yellow-600">
                      <input
                        type="checkbox"
                        checked={ingredientesSeleccionados[ing.id]?.esRemovible ?? false}
                        onChange={(e) => handleIngredienteRemovible(ing.id, e.target.checked)}
                        className="w-3 h-3"
                      />
                      Removible
                    </label>
                  )}
                </div>
              ))}
              {(!todosIngredientes || todosIngredientes.length === 0) && (
                <p className="text-gray-400 text-xs">No hay ingredientes disponibles.</p>
              )}
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm font-medium">{error}</p>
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