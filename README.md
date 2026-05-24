# Savomart Loyalty App

A customer-facing loyalty companion app built for the Savomart SDE Intern take-home challenge.

## Tech Stack
- **Backend**: FastAPI (Python) + SQLite
- **Frontend**: React + Vite
- **Map**: Leaflet + OpenStreetMap (free, no API key needed)
- **UI**: Custom CSS with Savomart brand colors (#782B90 purple, #FFF200 yellow)

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
# Runs on http://localhost:8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

## Test Login
- **Mobile**: `9999999999`
- **OTP**: `123456` (shown on screen in dev mode)

## Features
- ✅ Mobile OTP authentication
- ✅ Loyalty profile with points, tier, and coupons
- ✅ Offers browsing (all-store vs store-specific)
- ✅ Interactive map of stores (Leaflet + OpenStreetMap)
- ✅ Store list with nearest-first sorting (geolocation)
- ✅ Support contact info + help request form
- ✅ Logout

## AI Tools Used
Built with Claude (Anthropic) for code scaffolding and design decisions.

## Data Model
- `users` — mobile, name, email, points
- `coupons` — linked to user, code, discount, expiry
- `offers` — title, discount, store-specific flag
- `support_requests` — user submissions
- `otp_store` — temporary OTP with expiry
