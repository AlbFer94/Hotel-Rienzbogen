import { useParams, Link } from 'react-router';
import { camere } from '@/data/camere';
import { useLanguage } from '@/context/LanguageContext';
import { traduci } from '@/utils/traduci';
import { formattaPrezzo } from '@/utils/formati';
import { useState } from 'react';
import { dotazioni } from '@/data/dotazioni';
import { regole } from '@/data/regole';
import { stagioni } from '@/data/stagioni';
import AvailabilityForm from '@/components/forms/AvailabilityForm';
import './RoomDetailPage.css';

function RoomDetailPage() {
  const { lingua, traduzione } = useLanguage();
  const { id } = useParams();

  const camera = camere.find(item => item.id === id);

  const [fotoAttiva, setFotoAttiva] = useState(0);

  if (!camera) {
    return (
      <section className="page-section room-detail">
        <h1 className="name">{traduzione.camere.nonTrovata}</h1>
        <Link className="back-link" to="/rooms">
          {traduzione.camere.titolo}
        </Link>
      </section>
    );
  }

  const prezzo = formattaPrezzo(lingua, Math.min(...Object.values(camera.prezzi)));

  const mmddLocale = new Date()
    .toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
    })
    .replace('/', '-');

  function ottieniStagione() {
    const isAlta = stagioni.alta.some(({ da, a }) =>
      da <= a ? mmddLocale >= da && mmddLocale <= a : mmddLocale >= da || mmddLocale <= a,
    );

    return isAlta ? 'alta' : 'bassa';
  }

  return (
    <section className="page-section room-detail">
      <header className="header">
        <p className="eyebrow">{camera.etichetta[lingua]}</p>
        <h1 className="name">{camera.nome[lingua]}</h1>
        <div className="facts">
          <p className="meta">
            {traduci(lingua, 'camere.ospitiMetri', {
              numero: camera.ospitiMax,
              mq: camera.metriQuadri,
            })}
          </p>
          <p className="price">{traduci(lingua, 'camere.daPrezzo', { prezzo })}</p>
        </div>
      </header>

      <div className="gallery">
        <img
          className="main-photo"
          src={camera.foto[fotoAttiva].src}
          alt={camera.foto[fotoAttiva].alt[lingua]}
          width={1600}
          height={900}
        />
        <div className="thumbs">
          {camera.foto.map((item, index) => (
            <button
              className="thumb"
              type="button"
              key={index}
              onClick={() => setFotoAttiva(index)}
              aria-pressed={fotoAttiva === index}
              aria-label={traduci(lingua, 'camere.fotoDi', {
                numero: index + 1,
                totale: camera.foto.length,
              })}
            >
              <img src={item.src} alt="" width={1600} height={900} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <p className="description">{camera.descrizione[lingua]}</p>

      <h2 className="section-title">{traduzione.camere.inCamera}</h2>
      <ul className="amenities">
        {camera.dotazioni.map(dotazione => (
          <li className="amenity" key={dotazione}>
            <span className="icon material-symbols-outlined" aria-hidden="true">
              {dotazioni[dotazione].icona}
            </span>
            {dotazioni[dotazione].etichetta[lingua]}
          </li>
        ))}
      </ul>

      <h2 className="section-title">{traduzione.camere.prezzi}</h2>
      <div className="prices">
        {Object.entries(camera.prezzi).map(([chiave, valore]) => {
          const isCurrent = chiave === ottieniStagione();
          return (
            <div className={`price-col${isCurrent ? ' is-current' : ''}`} key={chiave}>
              <span>{traduzione.camere.stagioni[chiave]}</span>
              <p className="price">{formattaPrezzo(lingua, valore)}</p>
              {isCurrent && (
                <span className="current-badge">{traduzione.camere.stagioneInCorso}</span>
              )}
            </div>
          );
        })}
      </div>
      <p className="prices-note">
        {traduci(lingua, 'camere.prezziInfo', {
          prezzo: formattaPrezzo(lingua, regole.mezzaPensione),
        })}
      </p>

      <Link className="back-link" to="/rooms">
        {traduzione.camere.titolo}
      </Link>
      <AvailabilityForm idCamera={camera.id} />
    </section>
  );
}

export default RoomDetailPage;
