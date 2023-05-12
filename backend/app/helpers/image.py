from PIL import Image


def crop_image(image, crop_box: tuple(int, int, int, int)):
    """Crop image by crop box.

    Args:
        image: Image to crop.
        crop_box: Crop box.

    Returns:
        Cropped image.
    """
    img = Image.open(image)
    img.crop(crop_box)
    img.save(image)

    return image
