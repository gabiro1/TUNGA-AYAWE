import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT || 4000),
  databaseUrl: process.env.DATABASE_URL || '',
  databaseUrlUnpooled: process.env.DATABASE_URL_UNPOOLED || '',
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  timezone: process.env.TZ || 'Africa/Kigali',
};
