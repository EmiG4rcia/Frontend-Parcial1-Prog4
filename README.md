# Parcial 1 — Frontend (React + TypeScript)

Interfaz de usuario desarrollada con React, TypeScript y TanStack Query para el sistema de catálogo de productos.

## Tecnologías
- React 18 + TypeScript + Vite
- TanStack Query (useQuery, useMutation, invalidateQueries)
- React Router DOM con rutas dinámicas
- Tailwind CSS 4
- Axios

## Páginas
- **Categorías** — listado, alta, edición y eliminación con imagen
- **Ingredientes** — listado, alta, edición y eliminación con badge de alérgeno
- **Productos** — listado con imagen, alta, edición y eliminación
- **Detalle de Producto** — ruta dinámica `/productos/:id` con vinculación de categorías e ingredientes

## Instalación
```bash
pnpm install
```

## Ejecución
```bash
pnpm dev
```

Requiere el backend corriendo en `http://localhost:8000`.

## Video de presentación
[Link al video — pendiente de grabación]