import { useLanguage } from '../../context/LanguageContext';
import { getClientProjects, getOwnProjects } from '../../data/projects';
import './Projects.css';

const Project = ({ proj, className = '', openGallery }) => {
    const { t } = useLanguage();

    return (
        <article className={`project ${className}`}>
            <div className="project-cover">
                <img src={proj.slides[0]} alt="" loading="lazy" />
            </div>
            <div className="project-info">
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <p className="project-meta">{proj.tags.join(', ')}</p>
                {proj.note && <p className="project-meta"><i className="fas fa-lock" aria-hidden="true"></i> {proj.note}</p>}
                <div className="project-links">
                    {proj.web && (
                        <a className="btn btn-primary" href={proj.web} target="_blank" rel="noopener noreferrer" aria-label={`${proj.webLabel ?? t.web_btn}: ${proj.title}`}>
                            {proj.webLabel ?? t.web_btn}
                        </a>
                    )}
                    <button type="button" className="btn" onClick={() => openGallery(proj.slides)} aria-label={`${t.gallery_btn}: ${proj.title}`}>
                        {t.gallery_btn}
                    </button>
                    {proj.repo && (
                        <a className="btn" href={proj.repo} target="_blank" rel="noopener noreferrer" aria-label={`${t.code_btn}: ${proj.title}`}>
                            {t.code_btn}
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
};

const ProjectSection = ({ id, title, projects: [featured, ...rest], openGallery }) => (
    <section id={id} className="section">
        <div className="container">
            <h2>{title}</h2>
            <Project proj={featured} className="is-featured" openGallery={openGallery} />
            <div className="project-grid">
                {rest.map((proj) => <Project key={proj.title} proj={proj} openGallery={openGallery} />)}
            </div>
        </div>
    </section>
);

const Projects = ({ openGallery }) => {
    const { t } = useLanguage();

    return (
        <>
            <ProjectSection id="projects" title={t.client_title} projects={getClientProjects(t)} openGallery={openGallery} />
            <ProjectSection title={t.own_title} projects={getOwnProjects(t)} openGallery={openGallery} />
        </>
    );
};

export default Projects;
