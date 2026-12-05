import { useParams, Link } from 'react-router';
import { camere } from '@/data/camere';
import { useLanguage } from '@/context/LanguageContext';

function RoomDetail() {
  const { lingua, traduzione } = useLanguage();

  const { id } = useParams();

  const camera = camere.find(element => element.id === id);
  if (!camera) {
    return <p>{traduzione.camere.nonTrovata}</p>;
  }
  return (
    <section className="page-section">
      <h1>{camera.nome[lingua]}</h1>
      <p>{camera.descrizione[lingua]}</p>
      <img src={camera.foto[0].src} alt={camera.foto[0].alt[lingua]} />
      <Link to="/rooms">{traduzione.camere.titolo}</Link>
    </section>
  );
}

export default RoomDetail;
