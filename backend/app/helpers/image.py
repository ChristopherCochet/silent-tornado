import io
from PIL import Image
from fastapi import UploadFile
from ..db.schemas.image import CropData


def crop_image(image: UploadFile, crop_data: CropData):
    """Crop image by crop box.

    Args:
        image: Image to crop.
        crop_box: Crop box.

    Returns:
        Cropped image.
    """

    # Read the uploaded image data
    image_data = image.file.read()

    # Open the image with PIL
    pil_image = Image.open(io.BytesIO(image_data))

    # Extract the crop coordinates
    x, y, width, height = crop_data.x, crop_data.y, crop_data.width, crop_data.height

    # If width or height is 0, use the full image width or height
    if width == 0:
        width = pil_image.width
    if height == 0:
        height = pil_image.height

    # Perform the image cropping
    cropped_image = pil_image.crop((x, y, x + width, y + height))

    # Create a new file-like object from the cropped image data
    cropped_image_data = io.BytesIO()
    cropped_image.save(cropped_image_data, format="JPEG")

    return cropped_image_data.getvalue()
