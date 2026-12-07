import { formattaOra } from '@/utils/formati';
import './ServiceItem.css';
import { useLanguage } from '@/context/LanguageContext';

function ServiceItem({ servizio, dettaglio = false }) {
  const { lingua, traduzione } = useLanguage();

  return (
    <article className="service-item">
      <span className="icon material-symbols-outlined" aria-hidden="true">
        {servizio.icona}
      </span>

      <div className="body">
        <h3 className="name">{servizio.nome[lingua]}</h3>
        <p className="description">
          {dettaglio ? servizio.descrizione[lingua] : servizio.descrizioneBreve[lingua]}
        </p>
        {dettaglio && (
          <ul className="facts">
            {servizio.orario && (
              <li className="fact">
                <span className="fact-icon material-symbols-outlined" aria-hidden="true">
                  schedule
                </span>
                <span className="label">{`${traduzione.servizi.orario}:`}</span>
                <span>{`${formattaOra(lingua, servizio.orario.da)} – ${formattaOra(lingua, servizio.orario.a)}`}</span>
              </li>
            )}
            <li className="fact">
              <span className="fact-icon material-symbols-outlined" aria-hidden="true">
                euro
              </span>
              <span className="label">{`${traduzione.servizi.costo}:`}</span>
              <span>{servizio.costo[lingua]}</span>
            </li>
          </ul>
        )}
      </div>
    </article>
  );
}

export default ServiceItem;
