from app.email.client import EmailClient
from app.email.sender import FakeSender, SendGridSender
from backend.app.email.composer import EmailComposer

from ..config import settings


def is_production_environment():
    return settings.ENVIRONMENT == "production"


def create_email_sender():
    if is_production_environment() and settings.SENDGRID_API_KEY:
        return SendGridSender()

    return FakeSender()


sender = create_email_sender()
composer = EmailComposer()

email_client = EmailClient(sender=sender, composer=composer)
