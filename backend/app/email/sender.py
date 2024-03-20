import json

from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

from app.email.attachment import Attachment
from app.utils.logger import logger

from ..config import settings


class EmailSender:
    def setup_email(
        self,
        from_address: str,
        to_addresses: list[str],
        subject: str,
        data: str,
        template_id: str = None,
        attachments: list[Attachment] = None,
    ):
        if not to_addresses or not data:
            raise ValueError("Recipients and data cannot be empty")

        mail = Mail(
            from_email=from_address,
            to_emails=to_addresses,
            subject=subject,
        )

        mail.template_id = template_id
        mail.dynamic_template_data = data

        if attachments:
            for attachment in attachments:
                mail.add_attachment(attachment.to_sendgrid_attachment())

        return mail

    def add_attachments(self, mail: Mail, attachments: list[Attachment]):
        for attachment in attachments:
            logger.info("Adding attachment: %s", attachment.get_filename())
            mail.add_attachment(attachment.to_sendgrid_attachment())


class SendGridSender(EmailSender):
    def __init__(self):
        self.client = SendGridAPIClient(settings.SENDGRID_API_KEY)

    def send_email(
        self,
        from_address: str,
        to_addresses: list[str],
        subject: str,
        data: str,
        template_id: str = None,
        attachments: list[Attachment] = None,
    ):
        mail = self.setup_email(
            from_address, to_addresses, subject, data, template_id, attachments
        )
        self.client.send(mail)


class FakeSender(EmailSender):
    def send_email(
        self,
        from_address: str,
        to_addresses: list[str],
        subject: str,
        data: str,
        template_id: str = None,
        attachments: list[Attachment] = None,
    ):
        email_details = {
            "from": from_address,
            "to": to_addresses,
            "subject": subject,
            "data": data,
            "template_id": template_id,
            "attachments": [
                attachment.get_filename() for attachment in (attachments or [])
            ],
        }
        logger.info(json.dumps(email_details, indent=2))
