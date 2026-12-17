import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config.js';
import { connectDatabase } from './db.js';
import healthRouter from './routes/health.js';
import bookingsRouter from './routes/bookings.js';

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: config.frontendOrigin }));
app.use(express.json({ limit: '100kb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false }));

app.get('/', (req, res) => res.json({ name: 'TUNGA AYAWE API', version: '0.1.0' }));
app.use('/api/health', healthRouter);
app.use('/api/bookings', bookingsRouter);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: 'Something went wrong while processing your request.' });
});

connectDatabase()
  .then(() => app.listen(config.port, () => console.log(`API listening on http://localhost:${config.port}`)))
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
