/**
 * Habilidades agrupadas por área, cada una con su icono de Font Awesome (`icon`)
 * o, si Font Awesome no tiene ese logo, el de simple-icons (`logo`).
 * Importado en: src/pages/home/Home.jsx
 */

import { siExpress, siMysql, siPostgresql, siSupabase } from 'simple-icons';

export const getSkillsData = (t) => [
    {
        area: t.skill_cat_frontend,
        items: [
            { name: 'React', icon: 'fab fa-react' },
            { name: 'JavaScript', icon: 'fab fa-js' },
            { name: 'HTML5', icon: 'fab fa-html5' },
            { name: 'CSS3', icon: 'fab fa-css3-alt' },
            { name: 'Bootstrap', icon: 'fab fa-bootstrap' },
        ],
    },
    {
        area: t.skill_cat_backend,
        items: [
            { name: 'Node.js', icon: 'fab fa-node-js' },
            { name: 'Express', logo: siExpress },
            { name: 'PostgreSQL', logo: siPostgresql },
            { name: 'MySQL', logo: siMysql },
            { name: 'Supabase', logo: siSupabase },
        ],
    },
    {
        area: t.skill_cat_tools,
        items: [
            { name: 'Git', icon: 'fab fa-git-alt' },
            { name: 'GitHub', icon: 'fab fa-github' },
            { name: 'Figma', icon: 'fab fa-figma' },
            { name: t.skill_agile, icon: 'fas fa-people-group' },
            { name: t.skill_ai_dev, icon: 'fas fa-wand-magic-sparkles' },
        ],
    },
    {
        area: t.skill_cat_lang,
        items: [
            { name: t.lang_es, icon: 'fas fa-comments' },
            { name: t.lang_en, icon: 'fas fa-earth-europe' },
        ],
    },
];
