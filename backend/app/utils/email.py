from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from app.config import settings


def send_mail(message: str, subject: str, recipients: list[str]):
    """Send an email to a list of recipients using Sendgrid. Update the config.py file with your sender email and Sendgrid API key."""
    msg = Mail(
        subject, sender=settings.NO_REPLY_EMAIL, recipients=recipients, body=message
    )
    try:
        sg = SendGridAPIClient(settings.SENDGRID_API_KEY)
        sg.send(msg)
    except Exception as e:
        print(e.message)
