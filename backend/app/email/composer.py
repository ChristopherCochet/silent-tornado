from sendgrid.helpers.mail import Mail

from backend.app.email.attachment import Attachment
from backend.app.utils.logger import logger


class EmailComposer:
    @staticmethod
    def compose_email(
        from_address: str,
        to_addresses: list[str],
        subject: str,
        data: dict,
        template_id: str,
        attachments: list[Attachment],
    ) -> Mail:
        if not to_addresses or not data:
            raise ValueError("Recipients and data cannot be empty")

        mail = Mail(from_email=from_address, to_emails=to_addresses, subject=subject)
        mail.template_id = template_id
        mail.dynamic_template_data = data

        if attachments:
            for attachment in attachments:
                logger.info(f"Adding attachment: {attachment.get_filename()}")
                mail.add_attachment(attachment.to_sendgrid_attachment())

        return mail
