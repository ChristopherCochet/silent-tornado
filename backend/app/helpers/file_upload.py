from google.cloud import storage
from ..config import settings


def upload_file(file_stream, filename: str, content_type: str):
    """
    Uploads a file to a given Cloud Storage bucket and returns the public url
    to the new object.
    """
    bucketname = (
        settings.GOOGLE_STORAGE_BUCKET or settings.GOOGLE_CLOUD_PROJECT + "_bucket"
    )

    client = storage.Client()
    bucket = client.bucket(bucketname)
    blob = bucket.blob(filename)

    blob.upload_from_string(data=file_stream, content_type=content_type)
    # Ensure the file is publicly readable.
    blob.make_public()

    url = blob.public_url
    url = url.decode("utf-8")

    return url
