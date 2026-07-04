// Servidor Express mínimo. Por enquanto o backend só carrega o schema via migrations
// (`npm run migrate`); este servidor existe apenas como esqueleto e healthcheck.
// A integração com o app frontend ainda NÃO está feita — intencional.
import express from 'express';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', servico: 'charcutaria-backend' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`charcutaria-backend ouvindo em http://localhost:${PORT}`);
});
