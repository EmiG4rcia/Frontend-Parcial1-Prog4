// ============================================================
// PRODUCTOS PAGE
// ============================================================

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
} from "../api/productoApi";
import type { Producto, ProductoCreate } from "../types/producto";
import ProductoModal from "../components/ProductoModal";

export default function ProductosPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [productoEditando, setProductoEditando] = useState<Producto | null>(null);

  const {
    data: productos,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["productos"],
    queryFn: getProductos,
  });

  const crearMutation = useMutation({
    mutationFn: createProducto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
    },
  });

  const actualizarMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProductoCreate }) =>
      updateProducto(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: deleteProducto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
    },
  });

  function handleSubmit(data: ProductoCreate) {
    if (productoEditando) {
      actualizarMutation.mutate({ id: productoEditando.id, data });
    } else {
      crearMutation.mutate(data);
    }
  }

  function handleEditar(producto: Producto) {
    setProductoEditando(producto);
    setModalAbierto(true);
  }

  function handleNuevo() {
    setProductoEditando(null);
    setModalAbierto(true);
  }

  function handleEliminar(id: number) {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      eliminarMutation.mutate(id);
    }
  }

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500">Cargando productos...</p>
    </div>
  );

  if (isError) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-500">Error al cargar los productos.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Productos</h2>
          <button
            onClick={handleNuevo}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm font-medium"
          >
            + Nuevo Producto
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Imagen</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Precio</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Disponible</th>
                <th className="px-4 py-3">Acciones</th>
            </tr>
            </thead>
            <tbody>
              {productos?.map((producto) => (
                <tr key={producto.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{producto.id}</td>
                    <td className="px-4 py-3">
                        {producto.imagenes_url && producto.imagenes_url.length > 0 ? (
                        <img
                            src={producto.imagenes_url[0]}
                            alt={producto.nombre}
                            className="w-12 h-12 object-cover rounded-md border"
                            onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                            }}
                        />
                        ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-md border flex items-center justify-center text-gray-400 text-xs">
                            Sin img
                        </div>
                        )}
                    </td>
                    <td className="px-4 py-3 font-medium">{producto.nombre}</td>
                  <td className="px-4 py-3">${producto.precio_base.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    {producto.stock_cantidad === 0 ? (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">
                        Sin stock
                      </span>
                    ) : (
                      producto.stock_cantidad
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {producto.disponible ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                        Sí
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                        No
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 flex gap-3">
                    <button
                      onClick={() => navigate(`/productos/${producto.id}`)}
                      className="text-purple-600 hover:underline text-sm"
                    >
                      Vincular
                    </button>
                    <button
                      onClick={() => handleEditar(producto)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(producto.id)}
                      className="text-red-500 hover:underline text-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
              {productos?.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                    No hay productos registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductoModal
        isOpen={modalAbierto}
        productoEditando={productoEditando}
        onClose={() => setModalAbierto(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}