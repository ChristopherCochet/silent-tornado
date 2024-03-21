import json
from typing import Protocol

from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

from ..config import settings


class EmailSender(Protocol):
    def send_email(self, mail: Mail): ...


class SendGridSender:
    def __init__(self):
        self.client = SendGridAPIClient(settings.SENDGRID_API_KEY)

    def send_email(self, mail: Mail):
        self.client.send(mail)


class FakeSender:
    def send_email(self, mail: Mail):
        # Log the email details to a file or console for verification
        email_details = {
            "from": mail.from_email,
            "to": mail.to,
            "subject": mail.to,
            "content": mail.dynamic_template_data,
            "template_id": mail.template_id,
        }
        print(json.dumps(email_details, indent=2))  # Or write to a file
