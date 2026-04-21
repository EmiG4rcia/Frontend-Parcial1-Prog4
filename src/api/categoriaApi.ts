// ============================================================
// CATEGORIA API
// ============================================================
// Centraliza todas las llamadas HTTP al backend para Categoria.
// Usamos axios en lugar de fetch nativo porque maneja
// automáticamente la serialización JSON y los errores HTTP.
// BASE_URL apunta al backend FastAPI en desarrollo.
// ============================================================

import axios from "axios";
import type { Categoria, CategoriaCreate, CategoriaUpdate } from "../types/categoria";

const BASE_URL = "http://localhost:8000/categorias";

// Obtener todas las categorías
export const getCategorias = async (): Promise<Categoria[]> => {
  const res = await axios.get<Categoria[]>(BASE_URL);
  return res.data;
};

// Obtener una categoría por ID
export const getCategoriaById = async (id: number): Promise<Categoria> => {
  const res = await axios.get<Categoria>(`${BASE_URL}/${id}`);
  return res.data;
};

// Crear una nueva categoría
export const createCategoria = async (data: CategoriaCreate): Promise<Categoria> => {
  const res = await axios.post<Categoria>(BASE_URL, data);
  return res.data;
};

// Actualizar una categoría (PATCH = actualización parcial)
export const updateCategoria = async (id: number, data: CategoriaUpdate): Promise<Categoria> => {
  const res = await axios.patch<Categoria>(`${BASE_URL}/${id}`, data);
  return res.data;
};

// Eliminar una categoría (soft delete en el backend)
export const deleteCategoria = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};