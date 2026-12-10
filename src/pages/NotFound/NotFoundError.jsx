import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Section from '../../components/Section/Section';

const NotFoundError = () => {
    const { t } = useLanguage();

    return (
        <Section title={t.error_title}>
            <p className="muted" style={{ marginTop: '1rem' }}>{t.error_p}</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>{t.nav_home}</Link>
        </Section>
    );
};

export default NotFoundError;
