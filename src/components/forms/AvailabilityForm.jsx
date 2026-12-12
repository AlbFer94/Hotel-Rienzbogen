import { useLanguage } from '@/context/LanguageContext';
import { camere } from '@/data/camere';
import { regole } from '@/data/regole';
import { traduci } from '@/utils/traduci';
import { formattaPrezzo, formattaEmail } from '@/utils/formati';
import './AvailabilityForm.css';
import { useMemo, useState } from 'react';
import { ottieniStagione } from '@/utils/camere';

// Form di richiesta disponibilità, con esito e preventivo indicativo dopo l'invio.
// idCamera: la camera preselezionata (dalla scheda /rooms/:id); vuota in Contatti.
function AvailabilityForm({ idCamera = '' }) {
  const { lingua, traduzione } = useLanguage();

  const formDefault = {
    nome: '',
    email: '',
    arrivo: '',
    partenza: '',
    camera: idCamera,
    ospiti: '',
  };

  const erroriDefault = {
    arrivo: '',
    partenza: '',
    ospiti: '',
    nome: '',
    email: '',
  };

  const [formData, setFormData] = useState(formDefault);
  const [richieste, setRichieste] = useState([]);
  const [errori, setErrori] = useState(erroriDefault);
  const [esito, setEsito] = useState(false);

  const cameraSelezionata = camere.find(camera => camera.id === (formData.camera || idCamera));
  const ospitiMax = cameraSelezionata?.ospitiMax || 0;

  const ultimaRichiesta = richieste[richieste.length - 1];
  const cameraRichiesta =
    camere.find(camera => camera.id === (ultimaRichiesta?.camera || idCamera)) ?? camere[0];
  const notti = ultimaRichiesta
    ? Math.max(
        0,
        Math.round(
          (new Date(ultimaRichiesta.partenza) - new Date(ultimaRichiesta.arrivo)) /
            (1000 * 60 * 60 * 24),
        ),
      )
    : 0;

  /* calcola che stagione è in vigore partendo dalla data di arrivo */
  const qualeStagione = ottieniStagione(ultimaRichiesta?.arrivo.slice(5));

  const prezzo = cameraRichiesta.prezzi[qualeStagione] * notti * Number(ultimaRichiesta?.ospiti);

  /* Calcola la data locale attuale in formato YYY-MM-DD */
  const dataMinima = useMemo(() => {
    const oggi = new Date();
    const anno = oggi.getFullYear();
    const mese = String(oggi.getMonth() + 1).padStart(2, '0');
    const giorno = String(oggi.getDate()).padStart(2, '0');
    return `${anno}-${mese}-${giorno}`;
  }, []);

  function handleChange(event) {
    const nomeCampo = event.target.name;
    const nuovoValore = event.target.value;

    const oggettoAggiornato = {
      ...formData,
    };

    const nuoviErrori = {
      ...errori,
      [nomeCampo]: '',
    };

    oggettoAggiornato[nomeCampo] = nuovoValore;

    if (nomeCampo === 'arrivo' && nuovoValore < dataMinima) {
      nuoviErrori.arrivo = 'errore arrivo';
    }

    if (
      nomeCampo === 'partenza' &&
      oggettoAggiornato.arrivo &&
      oggettoAggiornato.partenza &&
      oggettoAggiornato.partenza < oggettoAggiornato.arrivo
    ) {
      nuoviErrori.partenza = 'errore partenza';
    } else if (nomeCampo === 'arrivo' || nomeCampo === 'partenza') {
      nuoviErrori.partenza = '';
    }

    if (nomeCampo === 'ospiti' && Number(nuovoValore) > ospitiMax) {
      nuoviErrori.ospiti = 'errore ospiti';
    }

    setErrori(nuoviErrori);

    setFormData(oggettoAggiornato);
  }

  function addRequest(event) {
    event.preventDefault();

    const isValidEmail = formattaEmail(formData.email);
    const nuoviErrori = { ...errori };

    if (!formData.nome) {
      nuoviErrori.nome = 'errore nome';
    }
    if (!isValidEmail) {
      nuoviErrori.email = 'errore email';
    }
    if (!formData.arrivo) {
      nuoviErrori.arrivo = 'arrivo mancante';
    }
    if (formData.arrivo >= formData.partenza) {
      nuoviErrori.partenza = 'errore partenza';
    }
    if (!formData.partenza) {
      nuoviErrori.partenza = 'partenza mancante';
    }
    if (!formData.ospiti) {
      nuoviErrori.ospiti = 'ospiti mancante';
    }

    /* Object.values(nuoviErrori) estrae l'array dei valori, ad esempio:
    ['', 'errore email', '', '', ''] 
    con .some controllo il valore di ogni stringa, se è vuota (' ') sarà false o qualunque stringa non vuota darà true.
    se Almeno una stringa è true ovvero se c'è almeno un errore nel form,
    allora il blocco esce con return e il form non viene inviato.
    */
    const haErrori = Object.values(nuoviErrori).some(valore => Boolean(valore));

    if (haErrori) {
      setErrori(nuoviErrori);
      return;
    }

    setRichieste([...richieste, formData]);

    setFormData(formDefault);

    setErrori(erroriDefault);

    setEsito(true);
  }

  return (
    <section className="availability" id="richiesta" aria-labelledby="richiesta-titolo">
      {esito ? (
        <div className="result" role="status">
          <p className="result-title">
            {traduci(lingua, 'richiesta.esito.titolo', { nome: ultimaRichiesta?.nome ?? '' })}
          </p>
          <p>
            {cameraRichiesta?.nome[lingua]} · {ultimaRichiesta?.arrivo} →{' '}
            {ultimaRichiesta?.partenza} (
            {traduci(lingua, 'richiesta.esito.notti', { numero: notti })}) ·{' '}
            {traduzione.richiesta.ospiti}: {ultimaRichiesta?.ospiti}
          </p>
          <p className="result-price">
            {traduci(lingua, 'richiesta.esito.preventivo', {
              prezzo: formattaPrezzo(lingua, prezzo),
            })}
          </p>
          <p className="result-note">{traduzione.richiesta.esito.demo}</p>
        </div>
      ) : (
        <>
          <h2 className="title" id="richiesta-titolo">
            {traduzione.cta.richiediDisponibilita}
          </h2>
          <p className="intro">{traduzione.richiesta.intro}</p>

          <form className="form" noValidate onSubmit={addRequest}>
            <div className="field">
              <label className="label" htmlFor="richiesta-nome">
                {traduzione.richiesta.nome}
              </label>
              <input
                className="input"
                id="richiesta-nome"
                name="nome"
                type="text"
                autoComplete="name"
                value={formData.nome}
                placeholder={traduzione.richiesta.placeholders.nome}
                onChange={handleChange}
              />
              {errori.nome && <p className="error">{traduzione.richiesta.errori.obbligatorio}</p>}
            </div>

            <div className="field">
              <label className="label" htmlFor="richiesta-email">
                {traduzione.richiesta.email}
              </label>
              <input
                className="input"
                id="richiesta-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                placeholder={traduzione.richiesta.placeholders.email}
                onChange={handleChange}
              />
              {errori.email && <p className="error">{traduzione.richiesta.errori.email}</p>}
            </div>

            <div className="field">
              <label className="label" htmlFor="richiesta-arrivo">
                {traduzione.richiesta.arrivo}
              </label>
              {
                /* Con un errore: aria-invalid="true" e aria-describedby="richiesta-arrivo-errore"
              sull'input, poi sotto
              <p className="error" id="richiesta-arrivo-errore">…</p>
              Stesso schema per tutti i campi. */
                (errori.arrivo === 'errore arrivo' && (
                  <p className="error" id="richiesta-arrivo-errore">
                    {traduzione.richiesta.errori.arrivoPassato}
                  </p>
                )) ||
                  (errori.arrivo === 'arrivo mancante' && (
                    <p className="error" id="richiesta-arrivo-errore">
                      {traduzione.richiesta.errori.obbligatorio}
                    </p>
                  ))
              }
              <input
                className="input"
                id="richiesta-arrivo"
                name="arrivo"
                type="date"
                value={formData.arrivo}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="richiesta-partenza">
                {traduzione.richiesta.partenza}
              </label>
              <input
                className="input"
                id="richiesta-partenza"
                name="partenza"
                type="date"
                value={formData.partenza}
                onChange={handleChange}
              />
              {(errori.partenza === 'errore partenza' && (
                <p className="error" id="richiesta-partenza-errore">
                  {traduzione.richiesta.errori.partenzaPrimaArrivo}
                </p>
              )) ||
                (errori.partenza === 'partenza mancante' && (
                  <p className="error" id="richiesta-partenza-errore">
                    {traduzione.richiesta.errori.obbligatorio}
                  </p>
                ))}
            </div>

            <p className="hint field-wide">
              {traduci(lingua, 'richiesta.soggiornoMinimo', regole.soggiornoMinimo)}
            </p>

            <div className="field">
              <label className="label" htmlFor="richiesta-camera">
                {traduzione.richiesta.camera}
              </label>
              <select
                className="input"
                id="richiesta-camera"
                name="camera"
                value={formData.camera}
                onChange={handleChange}
              >
                <option value="" disabled>
                  {traduzione.richiesta.scegliCamera}
                </option>
                {camere.map(camera => (
                  <option key={camera.id} value={camera.id}>
                    {camera.nome[lingua]}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="label" htmlFor="richiesta-ospiti">
                {traduzione.richiesta.ospiti}
              </label>
              <select
                className="input"
                id="richiesta-ospiti"
                name="ospiti"
                value={formData.ospiti}
                onChange={handleChange}
              >
                <option value="" disabled>
                  {traduzione.richiesta.ospiti}
                </option>
                {Array.from({ length: ospitiMax }, (_, index) => index + 1).map(numero => (
                  <option key={numero} value={numero}>
                    {numero}
                  </option>
                ))}
              </select>
              {(errori.ospiti === 'errore ospiti' && (
                <p className="error" id="richiesta-ospiti-errore">
                  {traduzione.richiesta.errori.troppiOspiti}
                </p>
              )) ||
                (errori.ospiti === 'ospiti mancante' && (
                  <p className="error" id="richiesta-ospiti-errore">
                    {traduzione.richiesta.errori.obbligatorio}
                  </p>
                ))}
            </div>

            <div className="actions field-wide">
              <button className="btn-cta" type="submit">
                {traduzione.richiesta.invia}
              </button>
            </div>
          </form>
        </>
      )}
    </section>
  );
}

export default AvailabilityForm;
