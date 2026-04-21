// ============================================================
// PRODUCTO DETAIL PAGE
// ============================================================
// Página de detalle de un producto individual.
// useParams extrae el :id de la URL
// Muestra relaciones con nombres reales de categorías e ingredientes
// Permite vincular/desvincular categorías e ingredientes
// ============================================================

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProductoById } from "../api/productoApi";
import { getCategorias } from "../api/categoriaApi";
import { getIngredientes } from "../api/ingredienteApi";
import axios from "axios";

const API = "http://localhost:8000";

export default function ProductoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Estado para los selects de vinculación
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
  const [esPrincipal, setEsPrincipal] = useState(false);
  const [ingredienteSeleccionado, setIngredienteSeleccionado] = useState("");
  const [esRemovible, setEsRemovible] = useState(false);

  // Query del producto
  const { data: producto, isLoading, isError } = useQuery({
    queryKey: ["productos", id],
    queryFn: () => getProductoById(Number(id)),
    enabled: !!id,
  });

  // Query de todas las categorías (para el select)
  const { data: todasCategorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: getCategorias,
  });

  // Query de todos los ingredientes (para el select)
  const { data: todosIngredientes } = useQuery({
    queryKey: ["ingredientes"],
    queryFn: getIngredientes,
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

  // Mutation: vincular categoría
  const vincularCategoriaMutation = useMutation({
    mutationFn: async () => {
      await axios.post(`${API}/producto-categorias/`, {
        producto_id: Number(id),
        categoria_id: Number(categoriaSeleccionada),
        es_principal: esPrincipal,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["producto-categorias", id] });
      setCategoriaSeleccionada("");
      setEsPrincipal(false);
    },
  });

  // Mutation: desvincular categoría
  const desvincularCategoriaMutation = useMutation({
    mutationFn: async (categoriaId: number) => {
      await axios.delete(`${API}/producto-categorias/${id}/${categoriaId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["producto-categorias", id] });
    },
  });

  // Mutation: vincular ingrediente
  const vincularIngredienteMutation = useMutation({
    mutationFn: async () => {
      await axios.post(`${API}/producto-ingredientes/`, {
        producto_id: Number(id),
        ingrediente_id: Number(ingredienteSeleccionado),
        es_removible: esRemovible,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["producto-ingredientes", id] });
      setIngredienteSeleccionado("");
      setEsRemovible(false);
    },
  });

  // Mutation: desvincular ingrediente
  const desvincularIngredienteMutation = useMutation({
    mutationFn: async (ingredienteId: number) => {
      await axios.delete(`${API}/producto-ingredientes/${id}/${ingredienteId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["producto-ingredientes", id] });
    },
  });

  // Helpers para obtener nombres reales
  const getNombreCategoria = (categoriaId: number) => {
    return todasCategorias?.find((c) => c.id === categoriaId)?.nombre ?? `ID: ${categoriaId}`;
  };

  const getNombreIngrediente = (ingredienteId: number) => {
    return todosIngredientes?.find((i) => i.id === ingredienteId)?.nombre ?? `ID: ${ingredienteId}`;
  };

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

        {/* Categorías vinculadas */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Categorías</h3>
          <div className="flex gap-2 flex-wrap mb-3">
            {productosCategorias && productosCategorias.length > 0 ? (
              productosCategorias.map((pc: any) => (
                <span
                  key={pc.categoria_id}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                    pc.es_principal
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {pc.es_principal ? "⭐ " : ""}
                  {getNombreCategoria(pc.categoria_id)}
                  <button
                    onClick={() => desvincularCategoriaMutation.mutate(pc.categoria_id)}
                    className="ml-1 text-red-400 hover:text-red-600 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))
            ) : (
              <p className="text-gray-400 text-sm">Sin categorías asignadas.</p>
            )}
          </div>

          {/* Vincular nueva categoría */}
          <div className="flex gap-2 items-center flex-wrap">
            <select
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Seleccionar categoría...</option>
              {todasCategorias?.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
            <label className="flex items-center gap-1 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={esPrincipal}
                onChange={(e) => setEsPrincipal(e.target.checked)}
                className="w-4 h-4"
              />
              Principal
            </label>
            <button
              onClick={() => vincularCategoriaMutation.mutate()}
              disabled={!categoriaSeleccionada}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              + Vincular
            </button>
          </div>
        </div>

        {/* Ingredientes vinculados */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Ingredientes</h3>
          <div className="flex gap-2 flex-wrap mb-3">
            {productosIngredientes && productosIngredientes.length > 0 ? (
              productosIngredientes.map((pi: any) => (
                <span
                  key={pi.ingrediente_id}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                    pi.es_removible
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {pi.es_removible ? "✂ " : ""}
                  {getNombreIngrediente(pi.ingrediente_id)}
                  <button
                    onClick={() => desvincularIngredienteMutation.mutate(pi.ingrediente_id)}
                    className="ml-1 text-red-400 hover:text-red-600 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))
            ) : (
              <p className="text-gray-400 text-sm">Sin ingredientes asignados.</p>
            )}
          </div>

          {/* Vincular nuevo ingrediente */}
          <div className="flex gap-2 items-center flex-wrap">
            <select
              value={ingredienteSeleccionado}
              onChange={(e) => setIngredienteSeleccionado(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Seleccionar ingrediente...</option>
              {todosIngredientes?.map((i) => (
                <option key={i.id} value={i.id}>{i.nombre}</option>
              ))}
            </select>
            <label className="flex items-center gap-1 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={esRemovible}
                onChange={(e) => setEsRemovible(e.target.checked)}
                className="w-4 h-4"
              />
              Removible
            </label>
            <button
              onClick={() => vincularIngredienteMutation.mutate()}
              disabled={!ingredienteSeleccionado}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              + Vincular
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}