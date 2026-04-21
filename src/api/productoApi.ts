// ============================================================
// PRODUCTO API
// ============================================================

import axios from "axios";
import type { Producto, ProductoCreate, ProductoUpdate } from "../types/producto";

const BASE_URL = "http://localhost:8000/productos";

export const getProductos = async (): Promise<Producto[]> => {
  const res = await axios.get<Producto[]>(BASE_URL);
  return res.data;
};

export const getProductoById = async (id: number): Promise<Producto> => {
  const res = await axios.get<Producto>(`${BASE_URL}/${id}`);
  return res.data;
};

export const createProducto = async (data: ProductoCreate): Promise<Producto> => {
  const res = await axios.post<Producto>(BASE_URL, data);
  return res.data;
};

export const updateProducto = async (id: number, data: ProductoUpdate): Promise<Producto> => {
  const res = await axios.patch<Producto>(`${BASE_URL}/${id}`, data);
  return res.data;
};

export const deleteProducto = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};