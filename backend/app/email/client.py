from app.email.attachment import Attachment
from app.email.sender import EmailSender
from backend.app.email.composer import EmailComposer

from ..config import settings


class EmailClient:
    def __init__(self, sender: EmailSender, composer: EmailComposer = EmailComposer()):
        self.sender = sender
        self.composer = composer

    def send_mail(
        self,
        recipients: list[str],
        subject: str,
        data: dict,
        template_id: str = None,
        attachments: list[Attachment] = None,
    ):
        mail = self.composer.compose_email(
            settings.NO_REPLY_EMAIL, recipients, subject, data, template_id, attachments
        )
        self.sender.send_email(mail=mail)
