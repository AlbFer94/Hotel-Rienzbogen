import express from 'express';
import { limitatore } from './middlewares/limiti-express.js';
import { LINGUE } from '../src/data/lingue.js';
import { componiAgentPrompt } from './prompt.js';

export const app = express();

/* Soglie di controllo per le chiamate POST */
const MAX_CARATTERI = 500;
const MAX_MESSAGGI = 20;
const MAX_PATH = 30;
const RUOLI_AMMESSI = ['assistant', 'user'];
const URL_API = 'https://openrouter.ai/api/v1/chat/completions';
const FETCH_TIMEOUT_MS = 20 * 1000; // 20 sec. per ogni tentativo (Netlify chiude a 60)
const MAX_TOKENS_DISPONIBILI = 1000;
const MAX_TOKENS_REASONING = 300;
const MODELS = process.env.OPENROUTER_MODELS.split(',').map(s => s.trim());
const CODICE_DI_ERRORE = {
  400: 'permanente',
  401: 'permanente',
  402: 'permanente',
  403: 'moderazione',
  408: 'temporaneo',
  429: 'temporaneo',
  502: 'temporaneo',
  503: 'temporaneo',
  504: 'temporaneo',
};
// Errori che spesso passano da soli, fornire  un secondo tentativo
const STATUS_DA_RIPROVARE = [502, 503, 504];

// Scrivo nel log i dettagli dell'errore ricevuto da OpenRouter
function logErroreApi(status, data) {
  console.log({
    errore: 'errore durante la chiamata API',
    status,
    message: data?.error?.message,
    metadata: JSON.stringify(data?.error?.metadata),
  });
}

// Crea l'errore con il codice per l'ospite e lo status, che serve a decidere se riprovare
function creaErrore(codice, status) {
  const errore = new Error(codice);
  errore.status = status;

  return errore;
}

// TimeoutError è l'errore di AbortSignal.timeout quando il tempo è scaduto
function isDaRiprovare(error) {
  return error.name === 'TimeoutError' || STATUS_DA_RIPROVARE.includes(error.status);
}

// Fa UN tentativo: restituisce il testo della risposta oppure lancia un errore
function chiediRisposta(datiDeiMessaggi) {
  const requestConfig = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    },
    // creato qui dentro, così ogni tentativo ha il suo timeout
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    body: JSON.stringify({
      models: MODELS,
      messages: datiDeiMessaggi,
      max_tokens: MAX_TOKENS_DISPONIBILI,
      reasoning: { max_tokens: MAX_TOKENS_REASONING },
    }),
  };

  return fetch(URL_API, requestConfig)
    .then(response => {
      if (!response.ok) {
        return response
          .json()
          .catch(() => null)
          .then(data => {
            logErroreApi(response.status, data);
            throw creaErrore(CODICE_DI_ERRORE[response.status] ?? 'temporaneo', response.status);
          });
      }
      return response.json();
    })
    .then(data => {
      // OpenRouter può rispondere 200 con un errore nel body: lo status vero è in error.code
      if (data.error) {
        logErroreApi(data.error.code, data);
        throw creaErrore('temporaneo', data.error.code);
      }

      if (data.choices.length === 0) {
        console.log('risposta mancante o parziale');
        throw new Error('temporaneo');
      }

      const risposta = data.choices[0].message.content;

      console.log(data.choices[0].finish_reason);

      if (!risposta) {
        console.log('risposta vuota o mancante');
        throw new Error('temporaneo');
      }

      console.log(data.model, data.usage);

      return risposta;
    });
}

app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({ message: 'connessione healthy' });
});

app.post('/api/chat', limitatore, async (req, res) => {
  const { pagina, lingua, messaggi } = req.body;

  if (!pagina || !lingua) {
    return res.status(400).json({ errore: 'Campi obbligatori mancanti' });
  }

  if (typeof pagina !== 'string' || pagina.length > MAX_PATH) {
    return res.status(400).json({ errore: 'la pagina di riferimento non è valida' });
  }

  if (!LINGUE.includes(lingua)) {
    return res.status(400).json({ errore: 'La lingua selezionata non è supportata.' });
  }

  if (!Array.isArray(messaggi) || messaggi.length === 0) {
    return res.status(400).json({ errore: 'errore sulla cronologia dei messaggi' });
  }

  if (messaggi.length > MAX_MESSAGGI) {
    return res.status(400).json({ errore: 'Limite massimo della chat raggiunto' });
  }

  const isValidMessage = messaggi.every(
    element =>
      RUOLI_AMMESSI.includes(element.role) &&
      typeof element.content === 'string' &&
      (element.role !== 'user' || element.content.length <= MAX_CARATTERI),
  );

  if (!isValidMessage) {
    return res.status(400).json({ errore: 'Messaggio non valido' });
  }

  if (messaggi[messaggi.length - 1].role !== 'user') {
    return res.status(400).json({ errore: 'errore ultimo messaggio, non è user' });
  }

  const datiDeiMessaggi = [
    {
      role: 'system',
      content: componiAgentPrompt(lingua, pagina),
    },
    ...messaggi,
  ];

  chiediRisposta(datiDeiMessaggi)
    .catch(error => {
      if (!isDaRiprovare(error)) {
        throw error;
      }

      console.log('primo tentativo fallito, riprovo:', error.message);
      return chiediRisposta(datiDeiMessaggi);
    })
    .then(risposta => {
      return res.status(200).json({ risposta });
    })
    .catch(error => {
      console.log('richiesta fallita:', error.message);

      let errorStatus;
      let errorCode;

      if (error.message === 'permanente') {
        errorStatus = 502;
        errorCode = 'permanente';
      } else if (error.message === 'moderazione') {
        errorStatus = 422;
        errorCode = 'moderazione';
      } else {
        errorStatus = 503;
        errorCode = 'temporaneo';
      }

      res.status(errorStatus).json({ errore: errorCode });
    });
});

app.use((err, _req, res, _next) => {
  //log per il debug in console

  console.error('Errore intercettato:', {
    status: err.status,
    type: err.type,
    message: err.message,
  });

  //recupero lo status dell'errore che viene intercettato
  const status = err.status || err.statusCode || 500;

  //risposta in json per il frontend
  res.status(status).json({ errore: 'permanente' });
});
