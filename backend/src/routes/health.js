import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ ok: true, service: 'tunga-ayawe-api', timezone: process.env.TZ || 'Africa/Kigali' });
});

export default router;
