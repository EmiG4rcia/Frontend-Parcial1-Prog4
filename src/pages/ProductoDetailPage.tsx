
// Página de detalle de un producto — solo lectura.
// useParams extrae el :id de la URL.
// Muestra las relaciones con nombres reales de categorías
// e ingredientes obtenidos del backend.
// No permite editar ni vincular desde esta página.

import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProductoById } from "../api/productoApi";
import { getCategoriaById } from "../api/categoriaApi";
import { getIngredienteById } from "../api/ingredienteApi";
import axios from "axios";

const API = "http://localhost:8000";

export default function ProductoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Query del producto
  const { data: producto, isLoading, isError } = useQuery({
    queryKey: ["productos", id],
    queryFn: () => getProductoById(Number(id)),
    enabled: !!id,
  });

  // Query de categorías del producto
  const { data: productosCategorias } = useQuery({
    queryKey: ["producto-categorias", id],
    queryFn: async () => {
      const res = await axios.get(`${API}/producto-categorias/producto/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  // Query de ingredientes del producto
  const { data: productosIngredientes } = useQuery({
    queryKey: ["producto-ingredientes", id],
    queryFn: async () => {
      const res = await axios.get(`${API}/producto-ingredientes/producto/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  // Query de todas las categorías para obtener nombres
  const { data: todasCategorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: async () => {
      const res = await axios.get(`${API}/categorias/`);
      return res.data;
    },
  });

  // Query de todos los ingredientes para obtener nombres
  const { data: todosIngredientes } = useQuery({
    queryKey: ["ingredientes"],
    queryFn: async () => {
      const res = await axios.get(`${API}/ingredientes/`);
      return res.data;
    },
  });

  // Query de ruta completa para cada categoría del producto
  const { data: rutaCategoria } = useQuery({
    queryKey: ["categoria-ruta", productosCategorias?.[0]?.categoria_id],
    queryFn: async () => {
      const principal = productosCategorias?.find((pc: any) => pc.es_principal);
      if (!principal) return null;
      const res = await axios.get(`${API}/categorias/${principal.categoria_id}/ruta`);
      return res.data;
    },
    enabled: !!productosCategorias && productosCategorias.length > 0,
  });

  function getNombreCategoria(categoriaId: number): string {
    return todasCategorias?.find((c: any) => c.id === categoriaId)?.nombre ?? `ID: ${categoriaId}`;
  }

  function getNombreIngrediente(ingredienteId: number): string {
    return todosIngredientes?.find((i: any) => i.id === ingredienteId)?.nombre ?? `ID: ${ingredienteId}`;
  }

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500">Cargando producto...</p>
    </div>
  );

  if (isError || !producto) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-500">Producto no encontrado.</p>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 pb-8">
      <button
        onClick={() => navigate("/productos")}
        className="text-blue-600 hover:underline text-sm mb-4 flex items-center gap-1"
      >
        ← Volver a Productos
      </button>

      <div className="bg-white rounded-lg shadow p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{producto.nombre}</h2>
            <p className="text-gray-500 mt-1">{producto.descripcion ?? "Sin descripción"}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">
              ${producto.precio_base.toFixed(2)}
            </p>
            <span className={`text-xs px-2 py-1 rounded-full ${
              producto.disponible
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}>
              {producto.disponible ? "Disponible" : "No disponible"}
            </span>
          </div>
        </div>

        {/* Imagen */}
        {producto.imagenes_url && producto.imagenes_url.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Imagen</h3>
            <img
              src={producto.imagenes_url[0]}
              alt={producto.nombre}
              className="w-48 h-48 object-cover rounded-lg border"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}

        {/* Stock */}
        <div className="border-t pt-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Stock:</span>{" "}
            {producto.stock_cantidad === 0 ? (
              <span className="text-red-600 font-medium">Sin stock</span>
            ) : (
              <span>{producto.stock_cantidad} unidades</span>
            )}
          </p>
        </div>

        {/* Categoría principal con ruta completa */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Categorías
          </h3>
          {productosCategorias && productosCategorias.length > 0 ? (
            <div className="space-y-2">
              {productosCategorias.map((pc: any) => (
                <div
                  key={pc.categoria_id}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                    pc.es_principal
                      ? "bg-blue-50 border border-blue-200"
                      : "bg-gray-50 border border-gray-200"
                  }`}
                >
                  {pc.es_principal && (
                    <span className="text-blue-600 font-bold text-xs">⭐ Principal</span>
                  )}
                  <span className="text-gray-700">
                    {pc.es_principal && rutaCategoria
                      ? rutaCategoria.path
                      : getNombreCategoria(pc.categoria_id)
                    }
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">Sin categorías asignadas.</p>
          )}
        </div>

        {/* Ingredientes */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Ingredientes
          </h3>
          {productosIngredientes && productosIngredientes.length > 0 ? (
            <div className="flex gap-2 flex-wrap">
              {productosIngredientes.map((pi: any) => (
                <span
                  key={pi.ingrediente_id}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    pi.es_removible
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {pi.es_removible ? "✂ " : ""}
                  {getNombreIngrediente(pi.ingrediente_id)}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">Sin ingredientes asignados.</p>
          )}
        </div>
      </div>
    </div>
  );
}