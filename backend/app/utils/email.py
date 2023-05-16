from pydantic import BaseModel
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import (
    Mail,
    Attachment,
    FileContent,
    FileName,
    FileType,
    Disposition,
)
from app.config import settings
import base64


class Attachment(BaseModel):
    filename: str
    type: str
    disposition: str


def send_mail(
    data,
    recipients: list[str],
    template_id: str = None,
    subject: str = None,
    attachment: Attachment = None,
):
    """Send an email to a list of recipients using Sendgrid. Update the config.py file with your sender email and Sendgrid API key."""
    if len(recipients) == 0 or data is None:
        raise Exception("Recipients and data cannot be empty")

    msg = Mail(
        from_email=settings.NO_REPLY_EMAIL,
        to_emails=recipients,
        subject=subject,
    )

    if template_id is not None:
        msg.template_id = template_id
        msg.dynamic_template_data = data
    else:
        msg.html_content = data

    if attachment is not None:
        with open(attachment.filename, "rb") as f:
            data = f.read()
            f.close()
        encoded_file = base64.b64encode(data).decode()

        attachedFile = Attachment(
            FileContent(encoded_file),
            FileName(attachment.filename),
            FileType(attachment.type),
            Disposition(attachment.disposition),
        )
        msg.attachment = attachedFile

    try:
        sg = SendGridAPIClient(settings.SENDGRID_API_KEY)
        sg.send(msg)
    except Exception as e:
        raise e
