// ============================================================
// CATEGORIA TYPES
// ============================================================
// Define la forma del objeto Categoria que viene del backend.
// Usamos 'interface' porque describe la forma de un objeto,
// no un valor. TypeScript usa esto para validar en compilación.
// ============================================================

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
  imagen_url: string | null;
  parent_id: number | null;
  created_at: string;
  updated_at: string;
}

// Datos necesarios para crear una categoría
export interface CategoriaCreate {
  nombre: string;
  descripcion?: string;
  imagen_url?: string;
  parent_id?: number | null;
}

// Datos para actualizar — todos opcionales
export interface CategoriaUpdate {
  nombre?: string;
  descripcion?: string;
  imagen_url?: string;
  parent_id?: number | null;
}