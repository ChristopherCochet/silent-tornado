from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from app.config import settings


def send_mail(data, subject: str, template_id: str, recipients: list[str]):
    """Send an email to a list of recipients using Sendgrid. Update the config.py file with your sender email and Sendgrid API key."""
    msg = Mail(
        from_email="tevci93@gmail.com",
        to_emails="tevci93+asd@gmail.com",
        subject="Sending with Twilio SendGrid is Fun",
    )
    msg.template_id = template_id
    msg.dynamic_template_data = data
    try:
        sg = SendGridAPIClient(settings.SENDGRID_API_KEY)
        sg.send(msg)
    except Exception as e:
        raise e
