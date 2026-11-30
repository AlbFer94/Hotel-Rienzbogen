import { Link } from "react-router";
import { useLanguage } from "@/context/LanguageContext";
import { formattaPrezzo } from "@/utils/formati";
import { traduci } from "@/utils/traduci";
import "./RoomCard.css";

function RoomCard({ camera }) {
    const { lingua, traduzione } = useLanguage();
    const prezzo = formattaPrezzo(lingua, Math.min(...Object.values(camera.prezzi)));

    return (
        <article className="room-card">
            <div className="media">
                <img
                    className="image"
                    src={camera.foto[0].src}
                    alt={camera.foto[0].alt[lingua]}
                    width={1600}
                    height={900}
                    loading="lazy"
                />
                <span className="badge">{camera.etichetta[lingua]}</span>
            </div>

            <div className="body">
                <h3 className="name">{camera.nome[lingua]}</h3>
                <p className="meta">
                    {traduci(lingua, 'camere.ospitiMetri', {
                        numero: camera.ospitiMax,
                        mq: camera.metriQuadri,
                    })}
                </p>
                <p className="description">
                    {camera.descrizioneBreve[lingua]}
                </p>
                <p className="price">
                    {traduci(lingua, 'camere.daPrezzo', { prezzo })}
                </p>
                <Link
                    to={`/rooms/${camera.id}`}
                    className="link"
                    aria-label={`${traduzione.cta.dettagli}, ${camera.nome[lingua]}`}
                >
                    {traduzione.cta.dettagli}
                </Link>
            </div>
        </article>
    );
}

export default RoomCard;