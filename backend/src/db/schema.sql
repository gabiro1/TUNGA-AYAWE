CREATE TABLE IF NOT EXISTS bookings (
  id BIGSERIAL PRIMARY KEY,
  reference VARCHAR(32) NOT NULL UNIQUE,
  customer_name VARCHAR(120) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  email VARCHAR(160),
  service VARCHAR(120) NOT NULL,
  message VARCHAR(2000) NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  preferred_contact VARCHAR(10) NOT NULL CHECK (preferred_contact IN ('Phone', 'Email')),
  status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Under Review', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled')),
  consent_given BOOLEAN NOT NULL DEFAULT FALSE,
  internal_notes VARCHAR(4000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS bookings_service_idx ON bookings (service);
CREATE INDEX IF NOT EXISTS bookings_status_idx ON bookings (status);
CREATE INDEX IF NOT EXISTS bookings_schedule_idx ON bookings (preferred_date, preferred_time, status);
