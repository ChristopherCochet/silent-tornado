from datetime import timedelta
import math
from fastapi import File, UploadFile
from google.cloud import storage
from ..config import settings
from uuid import uuid4


def upload_file(file: UploadFile, content_type: str, folder_name: str):
    """
    Uploads a file to a given Cloud Storage bucket and returns the public url
    to the new object.
    """
    if file.size > settings.MAX_FILE_SIZE:
        max_file_size_in_mb = (
            math.ceil((settings.MAX_FILE_SIZE / 1024 / 1024) * 10) / 10
        )
        raise ValueError(f"File size exceeds {max_file_size_in_mb} mb limit. ")

    file_id = str(uuid4())
    file_extension = file.filename.split(".")[-1]
    filename = f"{folder_name}/{file_id}.{file_extension}"

    bucketname = settings.GOOGLE_STORAGE_BUCKET

    client = storage.Client()
    bucket = client.bucket(bucketname)
    blob = bucket.blob(filename)

    blob.upload_from_string(data=file.file.read(), content_type=content_type)
    print(f"Uploaded {filename} to {bucketname} bucket")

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
    print(f"Deleted {filename} from {bucketname} bucket")
