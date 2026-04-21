// ============================================================
// PRODUCTO MODAL COMPONENT
// ============================================================

import { useState, useEffect } from "react";
import type { Producto, ProductoCreate } from "../types/producto";

interface Props {
  isOpen: boolean;
  productoEditando: Producto | null;
  onClose: () => void;
  onSubmit: (data: ProductoCreate) => void;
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


  useEffect(() => {
    if (productoEditando) {
      setNombre(productoEditando.nombre);
      setDescripcion(productoEditando.descripcion ?? "");
      setPrecioBase(productoEditando.precio_base);
      setStockCantidad(productoEditando.stock_cantidad);
      setDisponible(productoEditando.disponible);
      setImagenUrl(
        productoEditando.imagenes_url?.[0] ?? ""
      );
    } else {
      setNombre("");
      setDescripcion("");
      setPrecioBase(0);
      setStockCantidad(0);
      setDisponible(true);
      setImagenUrl("");
    }
  }, [productoEditando, isOpen]);

  if (!isOpen) return null;

  function handleSubmit() {
    if (!nombre.trim()) return;
    onSubmit({
      nombre: nombre.trim(),
      descripcion: descripcion.trim() || undefined,
      precio_base: precioBase,
      imagenes_url: imagenUrl.trim() ? [imagenUrl.trim()] : [],
      stock_cantidad: stockCantidad,
      disponible,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          {productoEditando ? "Editar Producto" : "Nuevo Producto"}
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
              placeholder="Ej: Pizza Margherita"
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
              placeholder="Ej: Pizza con tomate y mozzarella"
            />
          </div>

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