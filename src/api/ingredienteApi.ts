// ============================================================
// INGREDIENTE API
// ============================================================

import axios from "axios";
import type { Ingrediente, IngredienteCreate, IngredienteUpdate } from "../types/ingrediente";

const BASE_URL = "http://localhost:8000/ingredientes";

export const getIngredientes = async (): Promise<Ingrediente[]> => {
  const res = await axios.get<Ingrediente[]>(BASE_URL);
  return res.data;
};

export const getIngredienteById = async (id: number): Promise<Ingrediente> => {
  const res = await axios.get<Ingrediente>(`${BASE_URL}/${id}`);
  return res.data;
};

export const createIngrediente = async (data: IngredienteCreate): Promise<Ingrediente> => {
  const res = await axios.post<Ingrediente>(BASE_URL, data);
  return res.data;
};

export const updateIngrediente = async (id: number, data: IngredienteUpdate): Promise<Ingrediente> => {
  const res = await axios.patch<Ingrediente>(`${BASE_URL}/${id}`, data);
  return res.data;
};

export const deleteIngrediente = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};