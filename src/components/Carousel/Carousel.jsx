import { useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { getCarouselProjects } from '../../data/projects';
import './Carousel.css';

const START = 2; // Bravo Ghost

const Carousel = ({ openGallery }) => {
    const { t } = useLanguage();
    const track = useRef(null);

    // Start centred on Bravo Ghost, with an image on each side
    useEffect(() => {
        const el = track.current;
        const slide = el.children[START];
        el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: 'instant' });
    }, []);

    // Swipe, wheel and snapping are native scroll; the buttons move one slide and wrap at the ends
    const move = (direction) => {
        const el = track.current;
        const end = el.scrollWidth - el.clientWidth;
        const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
        const target = el.scrollLeft + direction * step;
        const left = target > end + step / 2 ? 0 : target < -step / 2 ? end : target;
        el.scrollTo({ left });
    };

    return (
        <div className="carousel">
            <ul className="carousel-track" ref={track}>
                {getCarouselProjects(t).map(({ title, slides }) => (
                    <li key={title}>
                        <button type="button" className="carousel-slide" onClick={() => openGallery(slides)} aria-label={`${t.gallery_btn}: ${title}`}>
                            <img src={slides[1]} alt="" loading="lazy" />
                            <span>{title}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <div className="carousel-controls">
                <button type="button" className="btn" onClick={() => move(-1)} aria-label={t.gallery_prev}>
                    <i className="fas fa-arrow-left" aria-hidden="true"></i>
                </button>
                <button type="button" className="btn" onClick={() => move(1)} aria-label={t.gallery_next}>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    );
};

export default Carousel;
