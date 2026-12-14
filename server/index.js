import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ message: 'connessione healthy' });
});

app.listen(PORT, error => {
  if (error) {
    throw error;
  }
  console.log(`Listening on PORT: ${PORT}`);
});
