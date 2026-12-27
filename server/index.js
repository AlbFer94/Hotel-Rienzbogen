import { app } from './app.js';

const PORT = process.env.PORT || 3001;

app.listen(PORT, errore => {
  if (errore) {
    throw errore;
  }
  console.log(`Listening on PORT: ${PORT}`);
});
