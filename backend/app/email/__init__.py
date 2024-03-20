from app.email.sender import EmailSender, FakeSender, SendGridSender

from ..config import settings


def is_production_environment():
    return settings.ENVIRONMENT == "production"


def create_email_sender() -> EmailSender:
    if settings.SENDGRID_API_KEY and is_production_environment():
        return SendGridSender()
    else:
        return FakeSender()


email_client = create_email_sender()
