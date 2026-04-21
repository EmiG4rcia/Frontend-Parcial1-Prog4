# Checklist — Frontend (React + TypeScript)

## Setup
- [x] Proyecto creado con Vite + TypeScript
- [x] Estructura de carpetas: pages, components, api, types, router
- [x] Tailwind CSS 4 configurado via @tailwindcss/vite
- [x] TanStack Query configurado con QueryClientProvider en main.tsx
- [x] React Router DOM configurado en src/router/index.tsx

## Componentes
- [x] Navbar con links activos usando useLocation
- [x] CategoriaModal con formulario tipado
- [x] IngredienteModal con formulario tipado y checkbox es_alergeno
- [x] ProductoModal con formulario tipado
- [x] Props tipadas con interfaces TypeScript en todos los componentes

## Páginas
- [x] CategoriasPage — tabla con imagen, CRUD completo
- [x] IngredientesPage — tabla con badge alérgeno, CRUD completo
- [x] ProductosPage — tabla con imagen, CRUD completo
- [x] ProductoDetailPage — ruta dinámica /productos/:id con vinculación

## Navegación
- [x] React Router DOM configurado
- [x] Ruta dinámica /productos/:id implementada
- [x] useParams para extraer el ID de la URL
- [x] useNavigate para navegación programática

## Estado Local
- [x] useState para formularios en modales
- [x] useState para control de modal abierto/cerrado
- [x] useState para entidad en edición
- [x] useEffect para sincronizar formulario al editar

## Integración y Server State
- [x] useQuery para listado de categorías
- [x] useQuery para listado de ingredientes
- [x] useQuery para listado de productos
- [x] useQuery para detalle de producto por ID
- [x] useMutation para crear, actualizar y eliminar en los tres módulos
- [x] invalidateQueries después de cada mutación exitosa
- [x] Estado de carga "Cargando..." en todas las páginas
- [x] Estado de error en todas las páginas

## Video de Presentación
- [ ] Duración: El video dura 15 minutos o menos.
- [ ] Audio/Video: La voz es clara y la resolución de pantalla permite leer el código.
- [ ] Demo: Se muestra el flujo completo desde la creación hasta la persistencia en la DB.