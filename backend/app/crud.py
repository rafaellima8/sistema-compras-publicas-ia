from sqlalchemy.orm import Session
from . import models, schemas

def get_file(db: Session, file_id: int):
    return db.query(models.File).filter(models.File.id == file_id).first()

def create_file(db: Session, filename: str, content: str):
    db_file = models.File(filename=filename, content=content)
    db.add(db_file)
    db.commit()
    db.refresh(db_file)
    return db_file

def create_analysis(db: Session, file_id: int, result: dict):
    db_analysis = models.Analysis(file_id=file_id, result=str(result))
    db.add(db_analysis)
    db.commit()
    db.refresh(db_analysis)
    return db_analysis