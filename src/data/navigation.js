/**
 * Secciones de la home, en el mismo orden en que aparecen en la página.
 * Importado en: src/components/Navbar/Navbar.jsx, src/pages/home/Home.jsx
 */

export const getNavigationData = (t) => [
    { name: t.nav_services, id: 'services' },
    { name: t.projects_title, id: 'projects' },
    { name: t.skills_title, id: 'skills' },
    { name: t.edu_title, id: 'education' },
    { name: t.about_title, id: 'about-me' },
];
