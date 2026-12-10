import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { getNavigationData } from '../../data/navigation';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(null);
    const { t, toggleLang } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const navLinks = getNavigationData(t);

    // Scroll spy: the last section whose top has passed under the header
    useEffect(() => {
        const ids = getNavigationData({}).map((link) => link.id);
        const onScroll = () => {
            const current = ids.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= 180);
            setActiveSection(current ?? null);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="navbar">
            <nav className="container nav-container">
                <Link to="/" className="logo" onClick={closeMenu}>Loli Mariscal</Link>

                <ul id="nav-links" className={`nav-links ${isMenuOpen ? 'is-open' : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <Link
                                to={`/${link.id}`}
                                className={activeSection === link.id ? 'active' : ''}
                                onClick={closeMenu}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="nav-actions">
                    <button type="button" className="nav-btn" onClick={toggleTheme} title={t.aria_theme} aria-label={t.aria_theme}>
                        <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true"></i>
                    </button>
                    <button type="button" className="nav-btn" onClick={toggleLang} title={t.aria_lang} aria-label={t.aria_lang}>
                        {t.lang_label}
                    </button>
                    <button
                        type="button"
                        className="nav-btn burger"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={t.aria_menu}
                        aria-expanded={isMenuOpen}
                        aria-controls="nav-links"
                    >
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true"></i>
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
