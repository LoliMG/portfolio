import './Section.css';

const Section = ({ id, title, children }) => (
    <section id={id} className="section">
        <div className="container">
            <h2>{title}</h2>
            <div>{children}</div>
        </div>
    </section>
);

export default Section;
