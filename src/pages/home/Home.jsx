import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { links } from '../../data/socials';
import { getNavigationData } from '../../data/navigation';
import { getEducationData } from '../../data/education';
import { getSkillsData } from '../../data/skills';
import Carousel from '../../components/Carousel/Carousel';
import GalleryModal from '../../components/GalleryModal/GalleryModal';
import Section from '../../components/Section/Section';
import Projects from '../projects/Projects';
import NotFoundError from '../NotFound/NotFoundError';
import './Home.css';

const sectionIds = getNavigationData({}).map(({ id }) => id);

const Home = () => {
    const { t } = useLanguage();
    const { section } = useParams();
    const { key } = useLocation();
    const [copied, setCopied] = useState(false);
    const [gallery, setGallery] = useState(null);
    const closeGallery = useCallback(() => setGallery(null), []);

    // `key` changes on every click, so the same menu link scrolls again.
    // On first load ('default') jump straight to the section: a smooth scroll gets cut while the page loads.
    // Without a section, keep the browser's own scroll position.
    useEffect(() => {
        if (section) document.getElementById(section)?.scrollIntoView({ behavior: key === 'default' ? 'instant' : 'auto' });
        else if (key !== 'default') window.scrollTo(0, 0);
    }, [section, key]);

    const copyEmail = async () => {
        await navigator.clipboard.writeText(links.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
    };

    if (section && !sectionIds.includes(section)) return <NotFoundError />;

    return (
        <>
            <div className="intro">
                <div className="hero container">
                    <div>
                        <p className="hero-role" lang="en">Fullstack Web Developer</p>
                        <h1>{t.hero_title}</h1>
                    </div>
                    <div>
                        <p className="hero-intro">{t.hero_p}</p>
                        <div className="hero-actions">
                            <Link to="/about-me" className="btn btn-primary">{t.btn_contact}</Link>
                            <Link to="/projects" className="btn">{t.btn_work}</Link>
                        </div>
                    </div>
                </div>

                <Carousel openGallery={setGallery} />
            </div>

            <Section id="services" title={t.services_title}>
                <ul className="perks services">
                    {[
                        { icon: 'fa-store', title: t.service_web, text: t.service_web_p },
                        { icon: 'fa-layer-group', title: t.service_app, text: t.service_app_p },
                        { icon: 'fa-arrows-rotate', title: t.service_update, text: t.service_update_p },
                    ].map(({ icon, title, text }) => (
                        <li key={icon} className="card">
                            <span className="icon-tile"><i className={`fas ${icon}`} aria-hidden="true"></i></span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ul>

                <h3 className="steps-title">{t.steps_title}</h3>
                <ol className="perks steps">
                    {[
                        { title: t.step_1, text: t.step_1_p },
                        { title: t.step_2, text: t.step_2_p },
                        { title: t.step_3, text: t.step_3_p },
                    ].map(({ title, text }) => (
                        <li key={title}>
                            <h4>{title}</h4>
                            <p>{text}</p>
                        </li>
                    ))}
                </ol>
            </Section>

            <Projects openGallery={setGallery} />

            <Section id="skills" title={t.skills_title}>
                <div className="skill-groups">
                    {getSkillsData(t).map(({ area, items }) => (
                        <div key={area} className="card">
                            <h3>{area}</h3>
                            <ul className="skill-tiles">
                                {items.map(({ name, icon, logo }) => (
                                    <li key={name}>
                                        {logo
                                            ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={logo.path} /></svg>
                                            : <i className={icon} aria-hidden="true"></i>}
                                        <span>{name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Section>

            <Section id="education" title={t.edu_title}>
                <ul className="edu-grid">
                    {getEducationData(t).map((course) => (
                        <li key={course.title} className="card">
                            <span className="icon-tile"><i className={course.icon} aria-hidden="true"></i></span>
                            <h3>{course.title}</h3>
                            <p className="card-place">{course.school}</p>
                        </li>
                    ))}
                </ul>
            </Section>

            <section id="about-me" className="section about">
                <div className="container">
                    <div className="about-intro">
                        <img src="/assets/avatar.webp" alt="Loli Mariscal" width="581" height="600" loading="lazy" />
                        <div>
                            <h2>{t.about_title}</h2>
                            <p>{t.about_p}</p>
                            <p className="card-place"><i className="fas fa-location-dot" aria-hidden="true"></i> {t.about_place}</p>
                        </div>
                    </div>

                    <ul className="perks">
                        {[
                            { icon: 'fa-comments', title: t.perk_talk, text: t.perk_talk_p },
                            { icon: 'fa-calendar-check', title: t.perk_available, text: t.perk_available_p },
                            { icon: 'fa-headset', title: t.perk_support, text: t.perk_support_p },
                        ].map(({ icon, title, text }) => (
                            <li key={icon} className="card">
                                <span className="icon-tile"><i className={`fas ${icon}`} aria-hidden="true"></i></span>
                                <div>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="contact">
                        <div>
                            <h2>{t.contact_title}</h2>
                            <p>{t.contact_p}</p>
                        </div>
                        <div className="contact-links">
                            <a className="btn btn-primary contact-main" href={`mailto:${links.email}`}>
                                <i className="fas fa-envelope" aria-hidden="true"></i> {t.btn_email}
                            </a>
                            <a className="btn btn-primary contact-main" href={`https://wa.me/${links.whatsapp}?text=${encodeURIComponent(t.whatsapp_text)}`} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-whatsapp" aria-hidden="true"></i> WhatsApp
                            </a>
                            <a className="btn" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-linkedin" aria-hidden="true"></i> LinkedIn
                            </a>
                            <a className="btn" href={links.github} target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-github" aria-hidden="true"></i> GitHub
                            </a>
                            <button type="button" className="btn" onClick={copyEmail} title={t.btn_copy_email}>
                                <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`} aria-hidden="true"></i>
                                <span aria-live="polite">{copied ? t.email_copied : links.email}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {gallery && <GalleryModal slides={gallery} closeModal={closeGallery} />}
        </>
    );
};

export default Home;
