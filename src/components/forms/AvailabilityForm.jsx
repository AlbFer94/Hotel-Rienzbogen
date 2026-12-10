import { useLanguage } from '@/context/LanguageContext';
import { camere } from '@/data/camere';
import { regole } from '@/data/regole';
import { traduci } from '@/utils/traduci';
import { normalizeEmail } from '@/utils/formati';
import { formattaEmail } from '@/utils/formati';
import './AvailabilityForm.css';
import { useMemo, useState } from 'react';

// Form di richiesta disponibilità: markup e classi pronti, la logica è da scrivere.
// idCamera: la camera preselezionata (dalla scheda /rooms/:id); vuota in Contatti.
function AvailabilityForm({ idCamera = '' }) {
  const { lingua, traduzione } = useLanguage();

  // TODO (Alberto): stato dei campi, onChange, validazione, onSubmit, esito.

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
  };

  const [formData, setFormData] = useState(formDefault);
  const [richieste, setRichieste] = useState([]);
  const [dataSelezionata, setDataSelezionata] = useState('');
  const [errori, setErrori] = useState(erroriDefault);

  const cameraSelezionata = camere.find(camera => camera.id === (formData.camera || idCamera));
  const ospitiMax = cameraSelezionata?.ospitiMax || 0;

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

    oggettoAggiornato[nomeCampo] = nuovoValore;

    if (nomeCampo === 'email') {
      oggettoAggiornato[nomeCampo] = normalizeEmail(nuovoValore);
    } else if (nomeCampo === 'arrivo' && nuovoValore < dataMinima) {
      setErrori({ ...errori, arrivo: 'errore arrivo' });
    } else if (nomeCampo === 'partenza' && nuovoValore < oggettoAggiornato.arrivo) {
      setErrori({ ...errori, partenza: 'errore partenza' });
    } else if (nomeCampo === 'ospiti' && Number(nuovoValore) > cameraSelezionata?.ospitiMax) {
      setErrori({ ...errori, ospiti: 'errore ospiti' });
    } else {
      setErrori(erroriDefault);
      setDataSelezionata(nuovoValore);
    }

    setFormData(oggettoAggiornato);
    console.log(oggettoAggiornato);
  }

  function addRequest(event) {
    event.preventDefault();

    setRichieste([...richieste, formData]);
    setFormData(formDefault);

    console.log(formData);
  }

  return (
    <section className="availability" id="richiesta" aria-labelledby="richiesta-titolo">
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
            onChange={handleChange}
          />
          {formData.nome.trim() == '' && (
            <p className="error">{traduzione.richiesta.errori.obbligatorio}</p>
          )}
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
            onChange={handleChange}
          />
          {formattaEmail(formData.email.trim()) == '' && (
            <p className="error">{traduzione.richiesta.errori.email}</p>
          )}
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
            errori.arrivo === 'errore arrivo' && (
              <p className="error" id="richiesta-arrivo-errore">
                {traduzione.richiesta.errori.arrivoPassato}
              </p>
            )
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
          {errori.partenza === 'errore partenza' && (
            <p className="error" id="richiesta-partenza-errore">
              {traduzione.richiesta.errori.partenzaPrimaArrivo}
            </p>
          )}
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
            defaultValue={idCamera}
            value={formData.camera}
            onChange={handleChange}
          >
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
          {errori.ospiti === 'errore ospiti' && (
            <p className="error" id="richiesta-ospiti-errore">
              {traduzione.richiesta.errori.troppiOspiti}
            </p>
          )}
        </div>

        <div className="actions field-wide">
          <button className="btn-cta" type="submit">
            {traduzione.richiesta.invia}
          </button>
        </div>
      </form>

      {/* Esito dopo l'invio, al posto del form o sotto:
          <div className="result" role="status">
            <p className="result-title">…</p>
            <p>…riepilogo…</p>
            <p className="result-note">{traduzione.richiesta.esito.demo}</p>
          </div> */}
    </section>
  );
}

export default AvailabilityForm;
