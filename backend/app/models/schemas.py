from pydantic import BaseModel, Field, constr, ConfigDict
from typing import List

class MigrationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    code: constr(
        min_length=1,
        max_length=10000
    ) = Field(..., description="COBOL code")


class Report(BaseModel):
    model_config = ConfigDict(extra="forbid")
    rulesApplied: List[str]
    warnings: List[str]
    errors: List[str]

class MigrationResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")
    convertedCode: str
    report: Report