# TUNGA AYAWE

Professional financial services website and booking platform.

## Structure

- `frontend/` React + Vite public website and staff dashboard shell
- `backend/` Express + Neon PostgreSQL API for bookings

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

In another terminal:

```powershell
cd backend
Copy-Item .env.example .env
# Set the Neon DATABASE_URL and DATABASE_URL_UNPOOLED values in .env, then:
npm install
npm run dev
```

The public interface is intentionally careful about unverified company information. Phone and email details remain marked as placeholders until the company supplies the confirmed values.
