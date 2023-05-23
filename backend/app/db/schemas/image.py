from pydantic import BaseModel


class CropData(BaseModel):
    x: int
    y: int
    width: int
    height: int
