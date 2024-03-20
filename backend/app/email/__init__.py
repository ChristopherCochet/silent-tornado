from app.email.sender import EmailSender

from ..config import settings


def create_email_client():
    if settings.SENDGRID_API_KEY and settings.ENVIRONMENT == "production":
        return EmailSender()
    return EmailSender(use_fake_client=True)


email_client = create_email_client()
