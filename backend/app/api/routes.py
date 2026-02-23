from fastapi import APIRouter
from fastapi import UploadFile, File, HTTPException
from fastapi import Depends
import re
from app.models.schemas import MigrationRequest, MigrationResponse
from app.engine.migration_engine import MigrationEngine
from app.security.api_key import validate_api_key

router = APIRouter()
engine = MigrationEngine()

MAX_FILE_SIZE = 2 * 1024 * 1024
SAFE_PATTERN = re.compile(r'^[A-Z0-9"\s<>=\-\.]*$', re.IGNORECASE)

@router.post("/migrate", response_model=MigrationResponse)
def migrate_code(request: MigrationRequest, api_key: str = Depends(validate_api_key)):
    code = request.code

    if not SAFE_PATTERN.match(code):
        raise HTTPException(
            status_code=400,
            detail="Invalid characters detected"
        )

    return engine.migrate(code)

@router.post("/migrate/file", response_model=MigrationResponse)
async def migrate_file(file: UploadFile = File(...), api_key: str = Depends(validate_api_key)):

    if not file.filename.endswith((".cbl", ".cob", ".txt")):
        raise HTTPException(status_code=400, detail="Invalid file type")

    content = await file.read()

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File too large")

    try:
        code = content.decode("utf-8")
        if not SAFE_PATTERN.match(code):
            raise HTTPException(
                status_code=400,
                detail="Invalid characters detected"
            )
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="File must be UTF-8 encoded")

    result = engine.migrate(code)

    return result