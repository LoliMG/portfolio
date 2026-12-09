/**
 * Archivo de datos para los proyectos.
 * Importado en: src/pages/projects/Projects.jsx
 */

const gallery = (folder, files) => files.map(f => `/assets/${folder}/${f}.webp`);

const eventosSlides = gallery('EventOS', ['eventos-1', 'eventos-2', 'eventos-3', 'eventos-4', 'eventos-5']);
const goodHabitSlides = gallery('GoodHabit', ['gh1', 'gh2', 'gh3', 'gh4']);
const circularSlides = gallery('CircularScore', ['cs4', 'cs2', 'cs3', 'cs1']);
const bookFlySlides = gallery('BookFly', ['bf1', 'bf2', 'bf3', 'bf4']);
const matatenaSlides = gallery('Matatena', ['matatena1', 'matatena2', 'matatena3']);
const gameroomSlides = gallery('GameroomLibrary', ['room-1', 'console', 'room-2', 'room-3']);
const bravoGhostSlides = gallery('BravoGhost', ['1-home', '5-editor', '2-youtube', '3-instagram', '4-galeria', '6-panel']);

export const getProjectsData = (t, openModal) => [
    {
        title: 'Bravo Ghost',
        desc: t.proj_data_8,
        badge: t.badge_client,
        note: t.private_code_note,
        isLive: false,
        tags: ['React', 'Node.js', 'Express', 'JWT', 'YouTube & Instagram APIs'],
        cover: bravoGhostSlides[0],
        links: [
            { type: 'app', url: 'https://bravoghost.com/', label: 'Web' },
            { type: 'gallery', action: () => openModal(bravoGhostSlides), label: t.gallery_btn }
        ],
    },
    {
        title: 'EventOS',
        desc: t.proj_data_5,
        badge: t.badge_client,
        note: t.private_note,
        isLive: false,
        tags: ['React', 'Node.js', 'PostgreSQL', 'Supabase', 'Google Calendar API'],
        cover: eventosSlides[0],
        links: [
            { type: 'gallery', action: () => openModal(eventosSlides), label: t.gallery_btn }
        ],
    },
    {
        title: 'CircularScore',
        desc: t.proj_data_2,
        badge: t.badge_client,
        note: t.private_note,
        isLive: false,
        tags: ['React', 'Node.js', 'Express', 'MySQL'],
        cover: circularSlides[0],
        links: [
            { type: 'gallery', action: () => openModal(circularSlides), label: t.gallery_btn }
        ],
    },
    {
        title: 'Gameroom Library',
        desc: t.proj_data_7,
        badge: '🟢 Live Demo',
        isLive: true,
        tags: ['React', 'TypeScript', 'Three.js', 'Supabase', 'PostgreSQL'],
        cover: gameroomSlides[0],
        links: [
            { type: 'app', url: 'https://gameroom-library.vercel.app' },
            { type: 'gallery', action: () => openModal(gameroomSlides), label: t.gallery_btn },
            { type: 'github', url: 'https://github.com/LoliMG/Gameroom-Library' }
        ],
    },
    {
        title: 'GoodHabits',
        desc: t.proj_data_1,
        badge: '⚡ Fullstack App',
        isLive: false,
        tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
        cover: goodHabitSlides[0],
        links: [
            { type: 'gallery', action: () => openModal(goodHabitSlides), label: t.gallery_btn },
            { type: 'github', url: 'https://github.com/LoliMG/GoodHabit' }
        ],
    },
    {
        title: 'BookFly',
        desc: t.proj_data_3,
        badge: '📚 Fullstack App',
        isLive: false,
        tags: ['React', 'Bootstrap', 'Node.js', 'Express', 'MySQL'],
        cover: bookFlySlides[0],
        links: [
            { type: 'gallery', action: () => openModal(bookFlySlides), label: t.gallery_btn },
            { type: 'github', url: 'https://github.com/LoliMG/LibraryProject' }
        ],
    },
    {
        title: 'Matatena',
        desc: t.proj_data_6,
        badge: '🟢 Live Demo',
        isLive: true,
        tags: ['HTML5', 'CSS3', 'JavaScript'],
        cover: matatenaSlides[0],
        links: [
            { type: 'app', url: 'https://matatena-eight.vercel.app/' },
            { type: 'gallery', action: () => openModal(matatenaSlides), label: t.gallery_btn },
            { type: 'github', url: 'https://github.com/LoliMG/matatena' }
        ],
    }
];
