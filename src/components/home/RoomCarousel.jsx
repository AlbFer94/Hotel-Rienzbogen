import { useEffect, useRef, useState } from 'react';
import RoomCard from '@/components/rooms/RoomCard';
import { useLanguage } from '@/context/LanguageContext';
import { traduci } from '@/utils/traduci';
import './RoomCarousel.css';

function RoomCarousel({ camere }) {
    const trackRef = useRef(null);
    const frameRef = useRef(0); // id del requestAnimationFrame in attesa (0 = nessuno)
    const [activeIndex, setActiveIndex] = useState(0);
    const { lingua } = useLanguage();

    // Se il componente sparisce mentre un calcolo è in attesa, lo annulla
    useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

    if (!camere || camere.length === 0) {
        return null;
    }

    // Distanza tra l'inizio di una card e l'inizio della successiva (larghezza + gap).
    // offsetLeft si misura dalla .track, che nel CSS ha position: relative.
    function getStep(track) {
        const slides = track.children;
        return slides.length > 1
            ? slides[1].offsetLeft - slides[0].offsetLeft
            : track.clientWidth;
    }

    function updateActiveIndex() {
        frameRef.current = 0;
        const track = trackRef.current;
        if (!track) return;

        // In fondo alla riga l'ultima card non può allinearsi a sinistra: la consideriamo attiva
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        const index = atEnd
            ? camere.length - 1
            : Math.round(track.scrollLeft / getStep(track));

        setActiveIndex(index); // se il valore non cambia, React non ridisegna
    }

    // Lo scroll scatta decine di volte al secondo: al massimo un calcolo per fotogramma
    function handleScroll() {
        if (frameRef.current) return;
        frameRef.current = requestAnimationFrame(updateActiveIndex);
    }

    // Senza behavior: usa lo scroll-behavior del CSS (morbido solo se l'utente non ha chiesto meno animazioni)
    function scrollToSlide(index) {
        const track = trackRef.current;
        if (!track) return;
        track.scrollTo({ left: index * getStep(track) });
    }

    return (
        <div className="room-carousel">
            <ul
                ref={trackRef}
                className="track"
                onScroll={handleScroll}
            >
                {camere.map((camera) => (
                    <li key={camera.id} className="slide">
                        <RoomCard camera={camera} />
                    </li>
                ))}
            </ul>

            <div className="dots">
                {camere.map((camera, index) => (
                    <button
                        key={camera.id}
                        type="button"
                        className={index === activeIndex ? 'dot is-active' : 'dot'}
                        onClick={() => scrollToSlide(index)}
                        aria-label={traduci(lingua, 'camere.mostra', { nome: camera.nome[lingua] })}
                        aria-current={index === activeIndex ? 'true' : undefined}
                    />
                ))}
            </div>
        </div>
    );
}

export default RoomCarousel;
