import { Link } from "react-router";
import { useLanguage } from "@/context/LanguageContext";
import { hotel } from "@/data/hotel";
import "./Hero.css";

function Hero() {
    const { lingua, traduzione } = useLanguage();

    return (
        <section className="hero">
            <img
                src="/img/h1-esterno.webp"
                alt={traduzione.home.heroAlt}
                width={1920}
                height={1080}
                fetchPriority="high"
                className="image"
            />

            <div className="content">
                <p className="eyebrow">
                    {`${hotel.indirizzo.comune[lingua]} · ${hotel.zona.valle[lingua]}, ${hotel.zona.regione[lingua]}`}
                </p>
                <h1 className="title">{hotel.nome}</h1>
                <p className="subtitle">{traduzione.home.sottotitolo}</p>

                <div className="actions">
                    <Link to="/contacts" className="btn-cta-secondary">
                        {traduzione.cta.richiediDisponibilita}
                    </Link>
                    <Link to="/rooms" className="btn-cta">
                        {traduzione.cta.scopriCamere}
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Hero;
