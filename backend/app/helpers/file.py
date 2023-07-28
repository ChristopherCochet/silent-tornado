import base64
from uuid import uuid4

from google.cloud import storage

from ..config import settings
from ..utils.logger import logger


def encode_file_to_base64(file_path: str):
    """
    Encodes a file to base64 string.
    """
    with open(file_path, "rb") as f:
        file = f.read()
        f.close()
    encoded_file = base64.b64encode(file).decode()

    return encoded_file


def upload_file(file_data: bytes, content_type: str, folder_name: str):
    """
    Uploads a file to a given Cloud Storage bucket and returns the public url
    to the new object.
    """

    file_id = str(uuid4())
    filename = f"{folder_name}/{file_id}.{content_type.split('/')[1]}"

    bucketname = settings.GOOGLE_STORAGE_BUCKET

    client = storage.Client()
    bucket = client.bucket(bucketname)
    blob = bucket.blob(filename)

    blob.upload_from_string(data=file_data, content_type=content_type)
    logger.info(f"Uploaded {filename} to {bucketname} bucket")

    # Generate signed url requires expiration time so we set it to 100 years
    # url = blob.generate_signed_url(
    #     version="v2",
    #     expiration=timedelta(days=365 * 100),
    #     method="GET",
    # )
    url = blob.public_url

    return url


def delete_uploaded_file(file_url: str):
    """
    Deletes a file from a given Cloud Storage bucket.
    """
    bucketname = settings.GOOGLE_STORAGE_BUCKET

    client = storage.Client()
    bucket = client.bucket(bucketname)

    file_name_parts = file_url.split("/")
    filename = file_name_parts[-2] + "/" + file_name_parts[-1]
    blob = bucket.blob(filename)
    generation_match_precondition = None

    blob.reload()  # Fetch blob metadata to use in generation_match_precondition.
    generation_match_precondition = blob.generation

    blob.delete(if_generation_match=generation_match_precondition)
    logger.info(f"Deleted {filename} from {bucketname} bucket")
