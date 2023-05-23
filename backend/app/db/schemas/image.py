from fastapi import Form


class CropData:
    def __init__(
        self,
        x: int = Form(0, ge=0),
        y: int = Form(0, ge=0),
        width: int = Form(0, ge=0),
        height: int = Form(0, ge=0),
    ):
        self.x = x
        self.y = y
        self.width = width
        self.height = height
