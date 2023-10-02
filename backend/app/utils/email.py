import json
from abc import ABC, abstractmethod
from typing import Dict, List

from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Attachment as SendgridAttachment
from sendgrid.helpers.mail import Mail

from ..config import settings
from .logger import logger


class Attachment(ABC):
    """
    Abstract class for email attachment
    """

    @abstractmethod
    def get_content(self) -> str:
        pass

    @abstractmethod
    def get_filename(self) -> str:
        pass

    @abstractmethod
    def get_file_type(self) -> str:
        pass

    @abstractmethod
    def get_disposition(self) -> str:
        pass


class SendGridAttachmentWrapper(Attachment):
    """
    Wrapper class for SendGrid attachment
    """

    def __init__(self, file_content, file_name, file_type, disposition):
        self.attachment = SendgridAttachment(
            file_content=file_content,
            file_name=file_name,
            file_type=file_type,
            disposition=disposition,
        )

    def get_content(self) -> str:
        return self.attachment.file_content.get()

    def get_filename(self) -> str:
        return self.attachment.file_name.get()

    def get_file_type(self) -> str:
        return self.attachment.file_type.get()

    def get_disposition(self) -> str:
        return self.attachment.disposition.get()


class EmailSender(ABC):
    """
    Abstract class for email sender
    """

    @abstractmethod
    def send_email(
        self,
        from_address: str,
        to_addresses: List[str],
        subject: str,
        data: Dict,
        template_id: str = None,
        attachments: List[Attachment] = None,
    ):
        """
        Send email using the configured email sender
        """


class SendGridClient(EmailSender):
    """
    SendGrid email sender client implementation using SendGrid API
    """

    def __init__(self):
        self.client = SendGridAPIClient(settings.SENDGRID_API_KEY)

    def send_email(
        self,
        from_address: str,
        to_addresses: List[str],
        subject: str,
        data: Dict,
        template_id: str = None,
        attachments: List[Attachment] = None,
    ):
        mail = self.setup_email(
            from_address, to_addresses, subject, data, template_id, attachments
        )
        self.client.send(mail)

    def setup_email(
        self,
        from_address: str,
        to_addresses: List[str],
        subject: str,
        data: Dict,
        template_id: str,
        attachments: List[Attachment],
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
            self.add_attachments(mail, attachments)

        return mail

    def add_attachments(self, mail, attachments: List[Attachment]):
        for attachment in attachments:
            logger.info("Adding attachment: %s", attachment.get_filename())
            mail.attachment = SendgridAttachment(
                file_content=attachment.get_content(),
                file_name=attachment.get_filename(),
                file_type=attachment.get_file_type(),
                disposition=attachment.get_disposition(),
            )


class FakeEmailClient(EmailSender):
    """
    Fake email sender client implementation for testing.
    """

    def send_email(
        self,
        from_address: str,
        to_addresses: List[str],
        subject: str,
        data: Dict,
        template_id: str = None,
        attachments: List[Attachment] = None,
    ):
        # Log the email details to a file or console for verification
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
        print(json.dumps(email_details, indent=2))  # Or write to a file


class EmailClient:
    """
    Email client to send emails using the configured email sender
    """

    def __init__(self, sender: EmailSender):
        self.sender = sender

    def send_mail(
        self,
        recipients: List[str],
        subject: str,
        data: Dict,
        template_id: str = None,
        attachments: List[Attachment] = None,
    ):
        self.sender.send_email(
            settings.NO_REPLY_EMAIL, recipients, subject, data, template_id, attachments
        )


# If you want to use the fake email client for local development, you can switch
# to the fake email client by uncommenting the following lines and commenting the lines below

# fake_email_client = FakeEmailClient()
# email_client = EmailClient(fake_email_client)

sendgrid_client = SendGridClient()
email_client = EmailClient(sendgrid_client)
