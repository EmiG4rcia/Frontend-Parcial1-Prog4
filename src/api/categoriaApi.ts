
/**
 *Centraliza todas las llamadas HTTP al backend para Categoria.
 Nuevas funciones para navegación del árbol:
 - getCategoriasConNivel(): árbol completo con niveles
  para el dropdown indentado del frontend
 - getCategoriasRaices(): solo categorías raíz
 - getCategoriaHijos(id): hijos directos de una categoría
 - getCategoriaRuta(id): ruta completa hasta la raíz
 
 */
 
import axios from "axios";
import type { Categoria, CategoriaCreate, CategoriaUpdate, CategoriaWithLevel } from "../types/categoria";

const BASE_URL = "http://localhost:8000/categorias";

// Endpoints existentes

export const getCategorias = async (): Promise<Categoria[]> => {
  const res = await axios.get<Categoria[]>(BASE_URL);
  return res.data;
};

export const getCategoriaById = async (id: number): Promise<Categoria> => {
  const res = await axios.get<Categoria>(`${BASE_URL}/${id}`);
  return res.data;
};

export const createCategoria = async (data: CategoriaCreate): Promise<Categoria> => {
  const res = await axios.post<Categoria>(BASE_URL, data);
  return res.data;
};

export const updateCategoria = async (id: number, data: CategoriaUpdate): Promise<Categoria> => {
  const res = await axios.patch<Categoria>(`${BASE_URL}/${id}`, data);
  return res.data;
};

export const deleteCategoria = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};

 // Nuevos endpoints para el árbol ───────────

export const getCategoriasRaices = async (): Promise<Categoria[]> => {
 
  const res = await axios.get<Categoria[]>(`${BASE_URL}/raices`);
  return res.data;
};

export const getCategoriaHijos = async (id: number): Promise<Categoria[]> => {
  const res = await axios.get<Categoria[]>(`${BASE_URL}/${id}/hijos`);
   return res.data;
};

export const  getCategoriaRuta = async (id: number):  Promise<{ categorias: Categoria[]; path: string }> => {
  const res = await axios.get<{ categorias: Categoria[]; path: string }>(`${BASE_URL}/${id}/ruta`);
  return res.data;

};

export const getCategoriasConNivel = async (): Promise<CategoriaWithLevel[]> => {
  const res = await axios.get<CategoriaWithLevel[]>(`${BASE_URL}/con-nivel`);
  
  return res.data;
};