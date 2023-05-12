from pydantic import BaseModel


class CropData(BaseModel):
    x: int = 0
    y: int = 0
    width: int = 0
    height: int = 0
