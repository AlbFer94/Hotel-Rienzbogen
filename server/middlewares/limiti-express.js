import { rateLimit } from 'express-rate-limit';

const errore = 'limite';

const limiteAlMinuto = rateLimit({
  windowMs: 1 * 60 * 1000, //1 minuto
  limit: 6, //limite di 6 richieste all'API ogni minuto
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { errore },
});

const limiteOrario = rateLimit({
  windowMs: 60 * 60 * 1000, //1 ora
  limit: 20, // limite di 20 richieste all'API ogni ora
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { errore },
});

export const limitatore = [limiteAlMinuto, limiteOrario];
