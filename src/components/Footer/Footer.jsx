import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Loli Mariscal</p>
                <Link to="/">{t.footer_back_to_top}</Link>
            </div>
        </footer>
    );
};

export default Footer;
