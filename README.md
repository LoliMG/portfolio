# Loli Mariscal · Portfolio

Portfolio personal de **Loli Mariscal**, desarrolladora Fullstack (React, Node.js, Express, PostgreSQL/MySQL).

🔗 **Web:** https://portfolio-loli-mariscal.vercel.app/  
💼 **LinkedIn:** https://www.linkedin.com/in/loli-mariscal-gonzalez/

![Vista previa](public/assets/og-image.jpg)

## Qué incluye

- Proyectos con galería de capturas, enlaces a código y demo cuando son públicos.
- Habilidades y formación.
- Bilingüe (ES/EN) y modo claro/oscuro.

## Stack

- **React 19** + **Vite**
- **React Router** (HashRouter)
- **CSS propio**, sin librerías de UI
- Desplegado en **Vercel**

## Ejecutar en local

```bash
npm install
npm run dev
```

Otros scripts: `npm run build`, `npm run preview` y `npm run lint`.

## Estructura

```
src/
├── components/   # Navbar, Footer, Section, GalleryModal…
├── context/      # Idioma (ES/EN) y tema (claro/oscuro)
├── data/         # Contenido: proyectos, formación, skills, textos
├── pages/        # Home, proyectos y página 404
└── routes/       # Rutas
```

Todo el contenido está en `src/data/`. Para añadir un proyecto basta con añadir una entrada en `projects.js` y sus textos en `translations.js`.

## Contacto

loli.mariscal@hotmail.com
