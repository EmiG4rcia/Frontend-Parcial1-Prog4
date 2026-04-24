

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
  imagen_url: string | null;
  parent_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface CategoriaCreate {
  nombre: string;
  descripcion?: string;
  imagen_url?: string;
  parent_id?: number | null;
}

export interface CategoriaUpdate {
  nombre?: string;
  descripcion?: string;
  imagen_url?: string;
  parent_id?: number | null;
}

// Para el dropdown indentado — incluye nivel y ruta completa
export interface CategoriaWithLevel {
  id: number;
  nombre: string;
  descripcion: string | null;
  imagen_url: string | null;
  parent_id: number | null;
  level: number;
  path: string;
}