# Kúpun - Next.js

Proyecto migrado de HTML/CSS estático a **Next.js 14** con TypeScript.

## Estructura del proyecto

```
kupun-nextjs/
├── public/
│   └── assets/          ← Todas las imágenes originales
├── src/
│   ├── app/
│   │   ├── layout.tsx        ← Layout raíz (navbar, bootstrap, fonts)
│   │   ├── globals.css       ← Todos los estilos originales migrados
│   │   ├── page.tsx          ← Página principal (index.html)
│   │   ├── quienes-somos/
│   │   │   └── page.tsx      ← Página ¿Quiénes Somos?
│   │   ├── blog/
│   │   │   └── page.tsx      ← Página Blog / Reconocimientos
│   │   ├── login/
│   │   │   └── page.tsx      ← Página Iniciar Sesión
│   │   └── registrar/
│   │       └── page.tsx      ← Página Registro
│   └── components/
│       ├── Navbar.tsx         ← Componente de navegación reutilizable
│       └── Footer.tsx         ← Componente de pie de página reutilizable
├── package.json
├── next.config.js
└── tsconfig.json
```

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## Build para producción

```bash
npm run build
npm start
```

## Rutas disponibles

| Ruta              | Página                    |
|-------------------|---------------------------|
| `/`               | Página principal          |
| `/quienes-somos`  | ¿Quiénes Somos?           |
| `/blog`           | Blog / Reconocimientos    |
| `/login`          | Iniciar Sesión            |
| `/registrar`      | Crear cuenta              |

## Cambios de HTML → Next.js

- `<a href="...">` → `<Link href="...">` (next/link)
- `<img>` → `<Image>` (next/image) con optimización automática
- CSS en `style.css` → `globals.css` (mismos estilos)
- Navbar y Footer extraídos como componentes reutilizables
- Formularios usan `useRouter` para navegación programática
- Las imágenes están en `/public/assets/` y se referencian como `/assets/...`
