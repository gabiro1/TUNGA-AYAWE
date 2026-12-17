import { Router } from 'express';
import { createBooking, findBookingByReferenceAndPhone } from '../models/Booking.js';
import { createBookingSchema } from '../validators/booking.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const parsed = createBookingSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Please check the submitted booking details.', fields: parsed.error.flatten().fieldErrors });
    }

    const booking = await createBooking(parsed.data);
    return res.status(201).json({ reference: booking.reference, status: booking.status, message: 'Booking request received.' });
  } catch (error) {
    return next(error);
  }
});

router.get('/:reference', async (req, res, next) => {
  try {
    const phone = String(req.query.phone || '').trim();
    if (!phone) return res.status(400).json({ error: 'A verification phone number is required.' });

    const booking = await findBookingByReferenceAndPhone(req.params.reference, phone);
    if (!booking) return res.status(404).json({ error: 'No booking matched those verification details.' });

    return res.json(booking);
  } catch (error) {
    return next(error);
  }
});

export default router;
