from pathlib import Path
import logging
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi_mail import ConnectionConfig, FastMail, MessageSchema, MessageType
from pydantic import BaseModel, EmailStr, Field, ValidationError
import uvicorn

# Load .env reliably from backend directory regardless of working directory
ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("portfolio.api")

app = FastAPI(title="Anirudha Portfolio API", version="2.2.0")

# Configure CORS
raw_origins = os.getenv("ALLOWED_ORIGINS", "*").strip()
allowed_origins = (
    ["*"]
    if raw_origins == "*"
    else [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=raw_origins != "*",
    allow_methods=["*"],
    allow_headers=["*"],
)


def _str_to_bool(value: str, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"true", "1", "yes", "on"}


# Email Configuration (normalized & safe against missing env vars)
MAIL_USERNAME = os.getenv("MAIL_USERNAME", "").strip()
# Google App Passwords are displayed with spaces; strip them for SMTP auth
MAIL_PASSWORD = os.getenv("MAIL_PASSWORD", "").replace(" ", "").strip()
MAIL_FROM = os.getenv("MAIL_FROM", "").strip() or MAIL_USERNAME
MAIL_TO = os.getenv("MAIL_TO", "anirudhakhemriya06@gmail.com").strip()
MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com").strip()
try:
    MAIL_PORT = int(os.getenv("MAIL_PORT", "587").strip() or "587")
except ValueError:
    MAIL_PORT = 587

default_ssl = MAIL_PORT == 465
MAIL_SSL_TLS = _str_to_bool(os.getenv("MAIL_SSL_TLS"), default=default_ssl)
MAIL_STARTTLS = _str_to_bool(os.getenv("MAIL_STARTTLS"), default=not MAIL_SSL_TLS)

mail_config: ConnectionConfig | None = None
mail_config_error: str | None = None

if MAIL_USERNAME and MAIL_PASSWORD and MAIL_FROM:
    try:
        mail_config = ConnectionConfig(
            MAIL_USERNAME=MAIL_USERNAME,
            MAIL_PASSWORD=MAIL_PASSWORD,
            MAIL_FROM=MAIL_FROM,
            MAIL_PORT=MAIL_PORT,
            MAIL_SERVER=MAIL_SERVER,
            MAIL_STARTTLS=MAIL_STARTTLS,
            MAIL_SSL_TLS=MAIL_SSL_TLS,
            USE_CREDENTIALS=True,
            VALIDATE_CERTS=True,
        )
    except ValidationError as exc:
        mail_config_error = f"Invalid mail configuration: {exc.errors()[0].get('msg', 'validation error')}"
        logger.error(mail_config_error)
else:
    missing = [
        name
        for name, val in (
            ("MAIL_USERNAME", MAIL_USERNAME),
            ("MAIL_PASSWORD", MAIL_PASSWORD),
            ("MAIL_FROM", MAIL_FROM),
        )
        if not val
    ]
    mail_config_error = f"Missing SMTP environment variables: {', '.join(missing)}"
    logger.warning(mail_config_error)


class ContactForm(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(..., min_length=1, max_length=5000)


@app.get("/")
async def root():
    return {
        "message": "Anirudha Portfolio API is active",
        "status": "online",
        "mail_configured": mail_config is not None,
    }


@app.get("/health")
async def health():
    return {
        "status": "ok",
        "mail_configured": mail_config is not None,
        "mail_server": MAIL_SERVER if mail_config else None,
        "mail_port": MAIL_PORT if mail_config else None,
        "config_issue": None if mail_config else mail_config_error,
    }


@app.post("/contact")
async def contact(form: ContactForm):
    name = form.name.strip()
    message_text = form.message.strip()

    if not name or not message_text:
        raise HTTPException(status_code=422, detail="Name and message cannot be empty.")

    logger.info("Contact transmission received from %s <%s>", name, form.email)

    if mail_config is None:
        raise HTTPException(
            status_code=503,
            detail=(
                "Mail service is not configured on this server. "
                f"{mail_config_error or 'Missing SMTP credentials.'}"
            ),
        )

    message = MessageSchema(
        subject=f"[Portfolio] Message from {name}",
        recipients=[MAIL_TO],
        reply_to=[form.email],
        body=(
            f"New portfolio transmission\n"
            f"--------------------------\n"
            f"Name:  {name}\n"
            f"Email: {form.email}\n\n"
            f"Message:\n{message_text}\n"
        ),
        subtype=MessageType.plain,
    )

    try:
        fm = FastMail(mail_config)
        await fm.send_message(message)
        logger.info("Email delivered to %s for sender %s", MAIL_TO, form.email)
    except Exception as exc:
        logger.exception("SMTP delivery failed: %s", exc)
        raise HTTPException(
            status_code=502,
            detail=(
                f"SMTP delivery failed ({type(exc).__name__}). "
                "Verify Gmail App Password, MAIL_USERNAME/MAIL_FROM, and SMTP connectivity."
            ),
        )

    return {
        "status": "success",
        "message": "Transmission delivered successfully.",
        "recipient": MAIL_TO,
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
