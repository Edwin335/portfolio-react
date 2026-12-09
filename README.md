# Portafolio — edwin.dev

Portafolio personal con un panel administrativo para gestionar su contenido sin tocar código.

- **Sitio público:** secciones Inicio, Conóceme, Proyectos, Habilidades y Contacto.
- **Panel administrativo (`/admin`):** crear, editar y eliminar proyectos con imagen, y editar los textos, tarjetas, categorías de habilidades (con íconos) y métodos de contacto.

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + TypeScript |
| Build | Vite |
| Estilos | Tailwind CSS 4 |
| Rutas | React Router 7 |
| Backend | Supabase (base de datos, autenticación y almacenamiento) |
| Iconos | lucide-react, react-icons |
| Pruebas | Vitest + Testing Library |
| CI | GitHub Actions (lint, pruebas y build) |

## Requisitos

- Node.js 24 (la misma versión que usa el CI)
- Un proyecto de Supabase configurado como se describe más abajo

## Instalación

```bash
npm install
cp .env.example .env.local   # luego completa los valores
npm run dev
```

### Variables de entorno

Se definen en `.env.local` (no se sube al repositorio). Ver `.env.example`.

| Variable | Descripción |
|---|---|
| `VITE_SUPABASE_URL` | URL del proyecto de Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clave pública (anon) del proyecto |

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Verificación de tipos y build de producción en `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run lint` | ESLint |
| `npm test` | Ejecuta las pruebas una vez |
| `npm run test:watch` | Pruebas en modo observación |

## Estructura

```
src/
├── components/
│   ├── admin/
│   │   ├── content/     Formularios de contenido (Conóceme, Habilidades, Contacto)
│   │   ├── dashboard/   Resumen del panel
│   │   ├── layout/      Menú lateral y encabezados del panel
│   │   └── projects/    Lista, tarjeta y formulario de proyectos
│   ├── layout/          Navbar y Footer del sitio público
│   ├── sections/        Secciones del sitio público
│   ├── ui/              Componentes reutilizables (Button, Field, Input, Card, ...)
│   └── ProtectedRoute.tsx
├── context/             Sesión de usuario (AuthProvider)
├── hooks/               useAuth, useAdminProjects
├── lib/                 Cliente de Supabase y utilidades
├── pages/               Login y Admin
├── services/            Acceso a Supabase (datos, autenticación y archivos)
├── types/               Tipos compartidos
└── test/                Configuración de pruebas
```

**Regla principal:** los componentes no llaman a Supabase directamente; lo hacen a través de `services/`.

## Supabase

### Tablas

- **`portfolio_content`**: una sola fila (`id = 1`) con los textos de Conóceme, Habilidades y Contacto. Las listas (tarjetas, categorías y métodos de contacto) se guardan en columnas `jsonb`.
- **`projects`**: proyectos del portafolio. Solo los que tienen `is_published = true` se muestran en el sitio público.

### Buckets de almacenamiento (públicos)

| Bucket | Uso | Límite | Formatos |
|---|---|---|---|
| `project-images` | Imágenes de proyectos | 5 MB | PNG, JPG, WEBP |
| `skill-icons` | Íconos de categorías de habilidades | 1 MB | PNG |

### Seguridad

- Las políticas RLS permiten **lectura pública** del contenido, de los proyectos publicados y de los archivos.
- **Crear, editar y eliminar** está restringido al usuario administrador, tanto en las tablas como en los buckets.
- El registro de nuevos usuarios está desactivado; el administrador se crea desde el panel de Supabase.
