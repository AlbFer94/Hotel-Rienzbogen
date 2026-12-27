import serverless from 'serverless-http';
import { withLambda } from '@netlify/aws-lambda-compat';
import { app } from '../app.js';

const appLambda = serverless(app);

const gestisciRichiesta = withLambda(appLambda);

export const config = {
  path: '/api/*',
  rateLimit: {
    windowLimit: 6,
    windowSize: 60, //secondi-- 6 richieste al minuto come in limiti-express.js
    aggregateBy: ['ip', 'domain'],
  },
};

export default gestisciRichiesta;
