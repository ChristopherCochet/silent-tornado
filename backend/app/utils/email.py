from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import (
    Mail,
    Attachment,
    Content,
)
from ..config import settings


def send_mail(
    data,
    recipients: list[str],
    subject: str,
    template_id: str = None,
    attachments: list[Attachment] = None,
):
    """Send an email to a list of recipients using Sendgrid. Update the config.py file with your sender email and Sendgrid API key."""
    if recipients is None or data is None:
        raise Exception("Recipients and data cannot be empty")

    mail = Mail(
        from_email=settings.NO_REPLY_EMAIL,
        to_emails=recipients,
        subject=subject,
    )

    if template_id is not None:
        mail.template_id = template_id
        mail.dynamic_template_data = data
    else:
        mail.content = Content("text/html", data)

    if attachments is not None and len(attachments) != 0:
        for attachment in attachments:
            print(f"Adding attachment: {attachment.file_name.get()}")
            mail.attachment = attachment

    try:
        sg = SendGridAPIClient(settings.SENDGRID_API_KEY)
        sg.send(mail)
    except Exception as e:
        raise e
