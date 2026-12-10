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
                <div className="project-links">
                    {proj.web && (
                        <a className="btn btn-primary" href={proj.web} target="_blank" rel="noopener noreferrer" aria-label={`${t.web_btn}: ${proj.title}`}>
                            {t.web_btn}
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

const Projects = ({ openGallery }) => {
    const { t } = useLanguage();
    const [featured, ...clients] = getClientProjects(t);

    return (
        <>
            <section id="projects" className="section">
                <div className="container">
                    <h2>{t.client_title}</h2>
                    <Project proj={featured} className="is-featured" openGallery={openGallery} />
                    <div className="project-grid">
                        {clients.map((proj) => <Project key={proj.title} proj={proj} openGallery={openGallery} />)}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2>{t.own_title}</h2>
                    <div className="project-grid">
                        {getOwnProjects(t).map((proj) => <Project key={proj.title} proj={proj} openGallery={openGallery} />)}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Projects;
