# Checklist — Frontend (React + TypeScript)

## Setup
- Proyecto creado con Vite + TypeScript
- Estructura de carpetas: pages, components, api, types, router
- Tailwind CSS 4 configurado via @tailwindcss/vite
- TanStack Query configurado con QueryClientProvider en main.tsx
- React Router DOM configurado en src/router/index.tsx

## Componentes
- Navbar con links activos usando useLocation
- CategoriaModal con formulario tipado
- IngredienteModal con formulario tipado y checkbox es_alergeno
- ProductoModal con formulario tipado
- Props tipadas con interfaces TypeScript en todos los componentes

## Páginas
- CategoriasPage — tabla con imagen, CRUD completo
- IngredientesPage — tabla con badge alérgeno, CRUD completo
- ProductosPage — tabla con imagen, CRUD completo
- ProductoDetailPage — ruta dinámica /productos/:id con vinculación

## Navegación
- React Router DOM configurado
- Ruta dinámica /productos/:id implementada
- useParams para extraer el ID de la URL
- useNavigate para navegación programática

## Estado Local
- useState para formularios en modales
- useState para control de modal abierto/cerrado
- useState para entidad en edición
- useEffect para sincronizar formulario al editar

## Integración y Server State
- useQuery para listado de categorías
- useQuery para listado de ingredientes
- useQuery para listado de productos
- useQuery para detalle de producto por ID
- useMutation para crear, actualizar y eliminar en los tres módulos
- invalidateQueries después de cada mutación exitosa
- Estado de carga "Cargando..." en todas las páginas
- Estado de error en todas las páginas

