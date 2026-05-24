from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import sqlite3, hashlib, os, httpx
from datetime import datetime

app = FastAPI(title="Savomart Loyalty API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB = "savomart.db"

# ── DB INIT ──────────────────────────────────────────────────────────────────
def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()
    c.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            mobile TEXT UNIQUE NOT NULL,
            name TEXT,
            email TEXT,
            points INTEGER DEFAULT 0,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS coupons (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            code TEXT,
            description TEXT,
            discount TEXT,
            expires_at TEXT,
            is_used INTEGER DEFAULT 0,
            FOREIGN KEY(user_id) REFERENCES users(id)
        );
        CREATE TABLE IF NOT EXISTS offers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            description TEXT,
            discount TEXT,
            store_id TEXT,
            is_all_stores INTEGER DEFAULT 1,
            valid_until TEXT,
            image_color TEXT
        );
        CREATE TABLE IF NOT EXISTS support_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            name TEXT,
            mobile TEXT,
            issue_category TEXT,
            description TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        );
        CREATE TABLE IF NOT EXISTS otp_store (
            mobile TEXT PRIMARY KEY,
            otp TEXT,
            expires_at REAL
        );
    """)

    # Seed demo user
    c.execute("INSERT OR IGNORE INTO users (mobile, name, email, points) VALUES (?,?,?,?)",
              ("9999999999", "Demo Customer", "demo@savomart.in", 1250))
    uid = c.execute("SELECT id FROM users WHERE mobile='9999999999'").fetchone()[0]

    # Seed coupons
    c.execute("SELECT COUNT(*) FROM coupons WHERE user_id=?", (uid,))
    if c.fetchone()[0] == 0:
        coupons = [
            (uid, "SAVE10", "10% off on groceries", "10%", "2026-07-31"),
            (uid, "FRESH20", "20% off on fresh produce", "20%", "2026-06-30"),
        ]
        c.executemany("INSERT INTO coupons (user_id,code,description,discount,expires_at) VALUES (?,?,?,?,?)", coupons)

    # Seed offers
    c.execute("SELECT COUNT(*) FROM offers")
    if c.fetchone()[0] == 0:
        offers = [
            ("Weekend Bonanza", "Double points on all purchases this weekend", "2x Points", None, 1, "2026-05-31", "#782B90"),
            ("Fresh Fruits Sale", "30% off on all fruits", "30% OFF", None, 1, "2026-06-15", "#2B9078"),
            ("Coimbatore Store Special", "Extra 15% at CBE store only", "15% OFF", "CBE001", 0, "2026-06-01", "#906E2B"),
            ("Member Exclusive", "Members get 500 bonus points on ₹1000+ bill", "500 pts", None, 1, "2026-12-31", "#2B4590"),
        ]
        c.executemany("INSERT INTO offers (title,description,discount,store_id,is_all_stores,valid_until,image_color) VALUES (?,?,?,?,?,?,?)", offers)

    conn.commit()
    conn.close()

init_db()

# ── MODELS ───────────────────────────────────────────────────────────────────
class SendOTPRequest(BaseModel):
    mobile: str

class VerifyOTPRequest(BaseModel):
    mobile: str
    otp: str

class SupportRequest(BaseModel):
    user_id: int
    name: str
    mobile: str
    issue_category: str
    description: str

# ── AUTH ─────────────────────────────────────────────────────────────────────
@app.post("/api/auth/send-otp")
def send_otp(req: SendOTPRequest):
    if len(req.mobile) != 10 or not req.mobile.isdigit():
        raise HTTPException(400, "Invalid mobile number")
    # Mock OTP — always 123456 for demo
    otp = "123456"
    import time
    conn = get_db()
    conn.execute("INSERT OR REPLACE INTO otp_store VALUES (?,?,?)",
                 (req.mobile, otp, time.time() + 300))
    conn.commit()
    conn.close()
    # In prod: send SMS via Twilio/MSG91
    return {"message": f"OTP sent to {req.mobile}", "dev_otp": otp}

@app.post("/api/auth/verify-otp")
def verify_otp(req: VerifyOTPRequest):
    import time
    conn = get_db()
    row = conn.execute("SELECT otp, expires_at FROM otp_store WHERE mobile=?", (req.mobile,)).fetchone()
    if not row or row["otp"] != req.otp or time.time() > row["expires_at"]:
        raise HTTPException(400, "Invalid or expired OTP")
    conn.execute("DELETE FROM otp_store WHERE mobile=?", (req.mobile,))

    # Auto-create user if not exists
    user = conn.execute("SELECT * FROM users WHERE mobile=?", (req.mobile,)).fetchone()
    if not user:
        conn.execute("INSERT INTO users (mobile, name, points) VALUES (?,?,?)",
                     (req.mobile, f"Customer {req.mobile[-4:]}", 100))
        conn.commit()
        user = conn.execute("SELECT * FROM users WHERE mobile=?", (req.mobile,)).fetchone()

    conn.commit()
    conn.close()
    return {"user_id": user["id"], "name": user["name"], "mobile": user["mobile"]}

# ── PROFILE ───────────────────────────────────────────────────────────────────
@app.get("/api/profile/{user_id}")
def get_profile(user_id: int):
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
    if not user:
        raise HTTPException(404, "User not found")
    coupons = conn.execute(
        "SELECT * FROM coupons WHERE user_id=? AND is_used=0", (user_id,)
    ).fetchall()
    conn.close()
    return {
        "id": user["id"],
        "name": user["name"],
        "mobile": user["mobile"],
        "email": user["email"],
        "points": user["points"],
        "coupons": [dict(c) for c in coupons],
        "member_since": user["created_at"][:10] if user["created_at"] else "2024-01-01"
    }

# ── OFFERS ────────────────────────────────────────────────────────────────────
@app.get("/api/offers")
def get_offers():
    conn = get_db()
    rows = conn.execute("SELECT * FROM offers ORDER BY id DESC").fetchall()
    conn.close()
    return [dict(r) for r in rows]

# ── STORES ────────────────────────────────────────────────────────────────────
@app.get("/api/stores")
async def get_stores():
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            resp = await client.get(
                "https://internal-service.savomart.in/bridge/api/store/list",
                params={"is_operational": "True"},
                headers={"X-cron-token": "savo-bridge-cron-secret"}
            )
            return resp.json()
    except Exception as e:
        # Fallback mock data if live API is down
        return {"stores": [
            {"id": "CBE001", "name": "Savomart Gandhipuram", "address": "Gandhipuram, Coimbatore", "lat": 11.0168, "lng": 76.9558, "phone": "0422-2345678", "hours": "8AM–10PM"},
            {"id": "CBE002", "name": "Savomart RS Puram", "address": "RS Puram, Coimbatore", "lat": 11.0080, "lng": 76.9498, "phone": "0422-2345679", "hours": "8AM–10PM"},
            {"id": "TPR001", "name": "Savomart Tiruppur", "address": "Palladam Rd, Tiruppur", "lat": 11.1085, "lng": 77.3411, "phone": "0421-2345678", "hours": "8AM–10PM"},
        ]}

# ── SUPPORT ───────────────────────────────────────────────────────────────────
@app.post("/api/support")
def submit_support(req: SupportRequest):
    conn = get_db()
    conn.execute(
        "INSERT INTO support_requests (user_id,name,mobile,issue_category,description) VALUES (?,?,?,?,?)",
        (req.user_id, req.name, req.mobile, req.issue_category, req.description)
    )
    conn.commit()
    conn.close()
    return {"message": "Support request submitted. We'll get back to you within 24 hours."}

@app.get("/api/support/info")
def support_info():
    return {
        "phone": "1800-XXX-XXXX",
        "email": "support@savomart.in",
        "hours": "Mon–Sat, 9 AM – 6 PM IST",
        "categories": ["Order Issue", "Points / Rewards", "Coupon Problem", "App Feedback", "Other"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
