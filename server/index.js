import express from 'express';
import { LINGUE } from '../src/data/lingue.js';

const app = express();
const PORT = process.env.PORT || 3001;

/* Soglie di controllo per le chiamate POST */
const MAX_CARATTERI = 500;
const MAX_MESSAGGI = 20;
const MAX_PATH = 30;
const RUOLI_AMMESSI = ['assistant', 'user'];

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ message: 'connessione healthy' });
});

app.post('/api/chat', (req, res) => {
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
      element.content.length <= MAX_CARATTERI,
  );

  if (!isValidMessage) {
    return res.status(400).json({ errore: 'Messaggio non valido' });
  }

  if (messaggi[messaggi.length - 1].role !== 'user') {
    return res.status(400).json({ errore: 'erroree ultimo messaggio, non è user' });
  }

  return res.status(200).json({ risposta: 'risposta di prova' });
});

app.listen(PORT, errore => {
  if (errore) {
    throw errore;
  }
  console.log(`Listening on PORT: ${PORT}`);
});
