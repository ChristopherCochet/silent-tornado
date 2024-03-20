from app.email.client import EmailClient
from app.email.sender import EmailSender

from ..config import settings

email_client = EmailClient(
    EmailSender()
    if settings.SENDGRID_API_KEY and settings.ENVIRONMENT == "production"
    else EmailSender(use_fake_client=True)
)
