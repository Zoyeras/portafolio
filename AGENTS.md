# AGENTS.md — Portafolio (React + Vite)

> Este repo **no** es `crud-udemy`. Para este proyecto, ignora las reglas de
> Angular/.NET del `AGENTS.md` padre. Stack real: **React 19 + TypeScript + Vite 7**.

## Lectura mínima

1. `README.md` — guía completa del repo.
2. `~/docs/portafolio-zoyeras.md` — estado, ramas, deploy y hallazgos.
3. `~/docs/README.md` — índice general.

## Mapa rápido

| Tema | Archivo |
|---|---|
| Entrada | `src/main.tsx` → `src/App.tsx` → `src/pages/HomePage.tsx` |
| Secciones | `HeroSection`, `AboutSection`, `ProjectsSection`, `ContactSection` |
| Proyectos | `src/data/portfolioProjects.ts` |
| Idioma | `src/types/language.ts` + estado en `App.tsx`; copy inline por componente |
| Estilos | `src/index.css` (tokens al inicio, navidad al final) |
| SEO/OG | `index.html` + `vite.config.ts` (`%SITE_URL%`) |
| Assets | `public/imagenes`, `public/Favicon` |
| Build | `dist/` (generado, gitignored) |

## Reglas del repo

- No editar `dist/`, `node_modules/` ni `.idea/`.
- Trabajar en ramas `feature/*` o `fix/*`; nunca en `main` ni `develop`.
- **No commitear ni hacer push sin pedirlo.** La variante navideña está en
  `feature/navidad` (`590c5bf`), fuera de `main`/`develop`. La documentación va
  en su propia rama/commit.
- No agregar dependencias sin autorización.
- Mantener los textos **ES/EN en pares**. Si se agrega un idioma, actualizar
  `Language` y todos los objetos `copy`/`Localized`.
- No usar `dangerouslySetInnerHTML` con datos dinámicos: `details` es HTML estático.
- No asumir utilidades Tailwind en el JSX: el diseño usa clases propias en
  `src/index.css`. Tailwind v4 solo aporta el preflight.
- Si cambias proyectos, respeta el orden y los campos. El destacado es el **primer
  proyecto con `demoUrl`**; la numeración de tarjetas depende de eso.
- El teléfono está duplicado en `App.tsx` (WhatsApp) y `ContactSection.tsx`
  (teléfono). Actualiza ambos.
- Los assets viven en `public/`; si renombras una ruta, actualiza `portfolioProjects.ts`
  o el componente que la usa.
- Conservar `aria-label`, navegación por teclado y `prefers-reduced-motion`.
- No hay tests ni CI. Verificar antes de cerrar:

```bash
npx tsc -b
npm run lint
npm run build
```

## Gotchas

- `src/index.css` tiene ~2.600 líneas: tokens en `:root`, luego navbar/hero/about/
  projects/modal/contact/footer, media queries 960/760/540 y bloque de Navidad.
- El modal de proyectos no tiene focus trap; solo Escape, backdrop y scroll lock.
- `useScrollReveal` está duplicado en tres componentes; si se extrae, hacerlo como
  cambio aparte.
- `public/Favicon/manifest.json` tiene rutas de iconos rotas (apuntan a la raíz).
- Los PDFs de `public/` no están enlazados; el CV apunta a un sitio externo.
- El deploy público no refleja `feature/navidad`: sirve la versión base sin la
  decoración ni los textos navideños.
