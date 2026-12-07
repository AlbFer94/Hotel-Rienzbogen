import './FeaturedService.css';
import { useLanguage } from '@/context/LanguageContext';
import { formattaOra } from '@/utils/formati';

function FeaturedService({ servizio }) {
  const { lingua, traduzione } = useLanguage();

  return (
    <article className="featured-service">
      <div className="media">
        <img
          className="photo"
          src={servizio.foto.src}
          alt={servizio.foto.alt[lingua]}
          width={1600}
          height={900}
        />
      </div>

      <div className="body">
        <h2 className="name">
          {servizio.nome[lingua]}
          <span className="icon material-symbols-outlined" aria-hidden="true">
            {servizio.icona}
          </span>
        </h2>
        <p className="description">{servizio.descrizione[lingua]}</p>

        <ul className="facts">
          <li className="fact">
            <span className="icon material-symbols-outlined" aria-hidden="true">
              schedule
            </span>
            <span className="label">{`${traduzione.servizi.orario}:`}</span>
            <span>{`${formattaOra(lingua, servizio.orario.da)} – ${formattaOra(lingua, servizio.orario.a)}`}</span>
          </li>
          <li className="fact">
            <span className="icon material-symbols-outlined" aria-hidden="true">
              euro
            </span>
            <span className="label">{`${traduzione.servizi.costo}:`}</span>
            <span>{servizio.costo[lingua]}</span>
          </li>
        </ul>
      </div>
    </article>
  );
}

export default FeaturedService;
