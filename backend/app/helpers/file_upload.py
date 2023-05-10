from google.cloud import storage
from ..config import settings


def upload_file(file_stream, filename: str, content_type: str):
    """
    Uploads a file to a given Cloud Storage bucket and returns the public url
    to the new object.
    """
    bucketname = settings.GOOGLE_STORAGE_BUCKET

    client = storage.Client()
    bucket = client.bucket(bucketname)
    blob = bucket.blob(filename)

    print(f"Uploading {filename} to {bucketname} bucket")
    blob.upload_from_string(data=file_stream, content_type=content_type)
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
