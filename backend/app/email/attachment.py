from abc import ABC, abstractmethod

from sendgrid.helpers.mail import Attachment as SendgridAttachment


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
