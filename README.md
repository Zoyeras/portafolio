# Portafolio — Samuel Loaiza (Zoyeras)

Portafolio personal de una sola página, bilingüe (ES/EN), con estética editorial
oscura y una variante navideña. React 19 + TypeScript + Vite 7.

- **Demo:** <https://portafolio-xi-three-59.vercel.app>
- **Repo:** <https://github.com/Zoyeras/portafolio>
- **Agentes IA:** ver [`AGENTS.md`](AGENTS.md) (mapa corto y reglas del repo).

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19.1 + TypeScript 5.8 |
| Build | Vite 7.0 + `@vitejs/plugin-react` |
| Estilos | CSS propio en `src/index.css`; Tailwind CSS v4 solo por el preflight |
| Estado | `useState` local; sin router ni librería de i18n |
| Datos | `src/data/portfolioProjects.ts` (estático) |
| Backend / tests | No tiene |
| Deploy | Vercel (build `npm run build`, salida `dist/`) |

Fuentes desde Google Fonts: **Space Grotesk** (display), **DM Sans** (body) e
**IBM Plex Mono** (mono).

## Arranque

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build -> dist/
npm run preview  # sirve dist/ (http://localhost:4173)
npm run lint     # ESLint
npx tsc -b       # typecheck sin emitir
```

Probado con Node 26.13.1 / npm 12.2.2. No hay `engines` en `package.json`.

## Estructura

```text
src/
├── main.tsx                  # createRoot + StrictMode
├── App.tsx                   # idioma, footer, WhatsApp, botón "subir"
├── pages/HomePage.tsx        # Hero -> About -> Projects
├── components/
│   ├── Navbar.tsx            # anchors, scroll spy, progreso, menú móvil
│   ├── HeroSection.tsx       # hero + copys ES/EN + decoración navideña
│   ├── AboutSection.tsx      # perfil, stats, stack, enfoque
│   ├── ProjectsSection.tsx   # destacado, grid, modal, scroll lock
│   ├── ProjectCard.tsx       # tarjeta reutilizable
│   ├── ContactSection.tsx    # email, LinkedIn, teléfono, CV
│   └── ChristmasDecor.tsx    # Snowfall, ChristmasLights, SantaHat, ChristmasTree
├── data/portfolioProjects.ts # fuente única de proyectos
├── types/language.ts         # type Language = "es" | "en"
└── index.css                 # tokens + todo el CSS (2583 líneas)
```

Otros archivos:

- `index.html` — SEO/OG, fuentes, favicons y `%SITE_URL%`.
- `vite.config.ts` — plugin que reemplaza `%SITE_URL%` con `VITE_SITE_URL`.
- `public/` — imágenes, favicons y PDFs.
- `dist/` — build generado (gitignored, no editar).

## Dónde editar cada cosa

| Qué | Archivo |
|---|---|
| Textos del hero | `src/components/HeroSection.tsx` (`copy`) |
| Perfil, skills y stats | `src/components/AboutSection.tsx` (`copy`, `skillGroups`) |
| Proyectos | `src/data/portfolioProjects.ts` |
| Destacado, numeración y modal | `src/components/ProjectsSection.tsx` |
| Tarjeta | `src/components/ProjectCard.tsx` |
| Contacto | `src/components/ContactSection.tsx` (`contactMethods`) |
| WhatsApp y footer | `src/App.tsx` |
| Navegación | `src/components/Navbar.tsx` (`NAV_ITEMS`) |
| Colores, tipografía, layout, animaciones | `src/index.css` (`:root` al inicio) |
| Navidad | `src/components/ChristmasDecor.tsx` + bloque `/* ══ NAVIDAD ══ */` al final de `index.css` |
| SEO/OG, fuentes, favicons | `index.html` |
| URL absoluta para OG | `VITE_SITE_URL` o fallback en `vite.config.ts` |

## Cómo funciona

- **Idioma:** `App` guarda `language` (`"es"` por defecto) y lo pasa a `Navbar`,
  `HomePage` y `ContactSection`. No se persiste ni va en la URL: al recargar vuelve
  a español. `document.documentElement.lang` se actualiza al cambiar.
- **Secciones:** anclas `#inicio`, `#sobremi`, `#proyectos`, `#contacto`. El navbar
  resalta la sección visible y muestra una barra de progreso de scroll.
- **Proyectos:** el destacado es el **primer proyecto con `demoUrl`**; si ninguno
  tiene, se usa el primero. El resto se numera 02, 03… El modal abre con
  `selectedProject`, bloquea el scroll, cierra con Escape/backdrop y renderiza
  `details` como HTML.
- **Animaciones:** `IntersectionObserver` agrega `.visible` a `.reveal*`;
  `prefers-reduced-motion` las desactiva.
- **Navidad:** en la rama `feature/navidad`, `Snowfall` y `app-shell--christmas`
  están siempre montados y el hero muestra "Edición Navidad · 2026". No hay
  selector por fecha.

## Datos de proyectos

`PortfolioProject` en `src/data/portfolioProjects.ts`:

- `title`, `description`, `details`, `noPublicDemoNote`: `{ es, en }`.
- `image`: ruta pública, p. ej. `/imagenes/Capturas Proyectos/imgServiRecord.png`.
- `technologies`: la tarjeta muestra 5 (destacado) o 4 (resto); el modal muestra todas.
- `demoUrl`, `frontendRepoUrl`, `backendRepoUrl`, `guideUrl`: opcionales.
  `guideUrl` existe pero ningún proyecto lo usa.
- `details` es HTML estático renderizado con `dangerouslySetInnerHTML`; no meter
  contenido de usuario.

## Deploy

- Vercel detecta Vite: build `npm run build`, output `dist`.
- `VITE_SITE_URL` (opcional) define el origen absoluto para `og:image` y
  `twitter:image`; si falta, se usa `https://portafolio-xi-three-59.vercel.app`.
- `vite.config.ts` reemplaza `%SITE_URL%` en `index.html` en dev y build.
- No hay `vercel.json`, `robots.txt` ni `sitemap.xml`.
- El deploy público sirve la versión base (sin textos navideños); la variante
  navideña vive en `feature/navidad`.

## Gotchas

- **Tailwind no se usa como framework de utilidades.** `@import "tailwindcss"`
  está solo por el preflight; los estilos son clases propias en `index.css`.
- **Contacto duplicado:** el teléfono está en `ContactSection.tsx` y en el link de
  WhatsApp de `App.tsx`; el CV enlaza a `https://cv-kappa-rust.vercel.app/`, no a
  los PDF locales.
- **PDFs sin uso:** `public/CV_Samuel_Loaiza_Backend_NET_{ES,EN}.pdf` y
  `public/assets/Hoja de vida Samuel Loaiza.pdf` no están enlazados desde el código.
- **Manifest de favicons roto:** `public/Favicon/manifest.json` apunta a
  `/android-icon-*.png` (raíz), pero los archivos están en `/Favicon/`.
  `site.webmanifest` tampoco se usa y apunta a archivos inexistentes.
- **Assets sin uso:** capturas viejas (`imgEcommerceLigero.png`,
  `imgGestorTareas.png`, `GestorTareas CRUD.png`, `imgIAutomation.png`) e iconos
  PNG duplicados.
- **Carpeta con espacio:** `public/imagenes/Capturas Proyectos/`; las rutas se usan
  con espacio y el navegador las codifica.
- **`dist/` es generado** y está en `.gitignore`; no editarlo.
- **Ramas:** `main`/`develop` tienen la versión base; la variante navideña vive
  en `feature/navidad` (`590c5bf`) y aún no está integrada. No revertirla sin pedirlo.
- **Sin tests ni CI.** Verificación mínima: `npx tsc -b`, `npm run lint`,
  `npm run build`.
- **Modal sin focus trap** ni retorno de foco; solo Escape, backdrop y scroll lock.

## Documentación

- `AGENTS.md` — reglas y mapa rápido para agentes IA.
- `~/docs/portafolio-zoyeras.md` — estado del proyecto, ramas, deploy y hallazgos
  (solo en esta máquina).
- `~/docs/README.md` — índice general de documentación.

## Licencia

MIT © 2025 Zoyeras.
