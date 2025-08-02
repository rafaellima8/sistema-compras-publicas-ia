from pydantic import BaseModel
from typing import Optional, Dict, Any

class FileBase(BaseModel):
    filename: str

class FileCreate(FileBase):
    content: str

class File(FileBase):
    id: int

    class Config:
        orm_mode = True

class AnalysisBase(BaseModel):
    result: Dict[str, Any]

class AnalysisCreate(AnalysisBase):
    file_id: int

class Analysis(AnalysisBase):
    id: int
    file_id: int

    class Config:
        orm_mode = True