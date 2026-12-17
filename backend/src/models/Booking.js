import { randomBytes } from 'node:crypto';
import { pool } from '../db.js';

function createReference() {
  return `TA-${new Date().getFullYear()}-${randomBytes(3).toString('hex').toUpperCase()}`;
}

export async function createBooking(data) {
  const result = await pool.query(
    `INSERT INTO bookings (
      reference, customer_name, phone, email, service, message,
      preferred_date, preferred_time, preferred_contact, consent_given
    ) VALUES ($1, $2, $3, NULLIF($4, ''), $5, $6, $7, $8, $9, $10)
    RETURNING reference, status`,
    [
      createReference(),
      data.customerName,
      data.phone,
      data.email || '',
      data.service,
      data.message,
      data.preferredDate,
      data.preferredTime,
      data.preferredContact,
      data.consentGiven,
    ],
  );

  return result.rows[0];
}

export async function findBookingByReferenceAndPhone(reference, phone) {
  const result = await pool.query(
    `SELECT
      reference,
      service,
      status,
      preferred_date::text AS "preferredDate",
      preferred_time::text AS "preferredTime",
      updated_at AS "updatedAt"
    FROM bookings
    WHERE reference = $1 AND phone = $2
    LIMIT 1`,
    [reference, phone],
  );

  return result.rows[0] || null;
}
