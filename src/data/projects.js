/**
 * Archivo de datos para los proyectos.
 * Importado en: src/pages/projects/Projects.jsx
 *
 * En `slides`, la primera imagen es la de la tarjeta y la segunda la del carrusel de la portada. `web`, `webLabel` (texto del botón de `web`, por defecto "Ver web"), `repo` y `note` son opcionales.
 */

const gallery = (folder, files) => files.map(f => `/assets/${folder}/${f}.webp`);

// En las dos listas, el primero se muestra destacado
export const getClientProjects = (t) => [
    {
        title: 'Bravo Ghost',
        desc: t.proj_data_8,
        tags: ['React', 'Node.js', 'Express', 'JWT', 'YouTube & Instagram APIs'],
        slides: gallery('BravoGhost', ['1-home', '4-galeria', '5-editor', '2-youtube', '3-instagram', '6-panel']),
        web: 'https://bravoghost.com/',
    },
    {
        title: 'EventOS',
        desc: t.proj_data_5,
        tags: ['React', 'Node.js', 'PostgreSQL', 'Supabase', 'Google Calendar API'],
        slides: gallery('EventOS', ['eventos-1', 'eventos-5', 'eventos-2', 'eventos-3', 'eventos-4']),
        note: t.proj_private,
    },
    {
        title: 'CircularScore',
        desc: t.proj_data_2,
        tags: ['React', 'Node.js', 'Express', 'MySQL'],
        slides: gallery('CircularScore', ['cs4', 'cs2', 'cs3', 'cs1']),
        note: t.proj_private,
    },
];

export const getOwnProjects = (t) => [
    {
        title: 'SkyTure',
        desc: t.proj_data_9,
        tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
        slides: gallery('SkyTure', ['canvas', 'arbol', 'escaleta', 'personajes', 'mundo', 'cronologia', 'inspiracion', 'login']),
        web: 'https://skyture-demo.vercel.app',
        webLabel: t.demo_btn,
    },
    {
        title: 'Gameroom Library',
        desc: t.proj_data_7,
        tags: ['React', 'TypeScript', 'Three.js', 'Supabase', 'PostgreSQL'],
        slides: gallery('GameroomLibrary', ['room-1', 'room-3', 'room-2', 'console']),
        web: 'https://gameroom-library.vercel.app',
        repo: 'https://github.com/LoliMG/Gameroom-Library',
    },
    {
        title: 'GoodHabits',
        desc: t.proj_data_1,
        tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
        slides: gallery('GoodHabit', ['gh1', 'gh2', 'gh3', 'gh4']),
        repo: 'https://github.com/LoliMG/GoodHabit',
    },
    {
        title: 'Bookfly',
        desc: t.proj_data_3,
        tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'JWT'],
        slides: gallery('BookFly', ['inicio', 'ficha', 'coleccion', 'foro', 'citas', 'muro', 'estadisticas', 'mensajes']),
        web: 'https://bookfly-demo.vercel.app',
        webLabel: t.demo_btn,
    },
    {
        title: 'Matatena',
        desc: t.proj_data_6,
        tags: ['HTML5', 'CSS3', 'JavaScript'],
        slides: gallery('Matatena', ['matatena1', 'matatena2', 'matatena3']),
        web: 'https://matatena-eight.vercel.app/',
        repo: 'https://github.com/LoliMG/matatena',
    },
];

// Bravo Ghost es el que se ve al abrir la página (ver START en Carousel.jsx)
export const getCarouselProjects = (t) => {
    const [bravoGhost, , circularScore] = getClientProjects(t);
    const [skyTure, gameroom, goodHabits, bookFly, matatena] = getOwnProjects(t);
    return [circularScore, gameroom, bravoGhost, skyTure, bookFly, goodHabits, matatena];
};
