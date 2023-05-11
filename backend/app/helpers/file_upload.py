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

    url = blob.public_url

    return url


def delete_uploaded_file(file_url: str):
    """
    Deletes a file from a given Cloud Storage bucket.
    """
    bucketname = settings.GOOGLE_STORAGE_BUCKET

    client = storage.Client()
    bucket = client.bucket(bucketname)

    filename = file_url.split("/")[-1]
    blob = bucket.blob(filename)

    if blob.exists():
        print(f"Deleting {filename} from {bucketname} bucket")
        blob.delete()
    else:
        print(f"{filename} does not exist in {bucketname} bucket")
