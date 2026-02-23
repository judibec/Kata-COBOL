from app.engine.grammar import parser
from app.engine.transformer import CobolToPythonTransformer
from app.engine.report import generate_report
from lark.exceptions import LarkError

class MigrationEngine:

    def migrate(self, code: str):

        warnings = []
        errors = []

        try:
            tree = parser.parse(code)
            transformer = CobolToPythonTransformer()
            converted_code = transformer.transform(tree)
        except LarkError as e:
            errors.append(
                f"Syntax error at line {e.line}, column {e.column}"
            )
            return {
                "convertedCode": "",
                "report": generate_report([], [], errors)
            }



        for var in transformer.used_variables:
            if var not in transformer.assigned_variables:
                warnings.append(f"Variable '{var}' used before assignment")

        for var in transformer.assigned_variables:
            if var not in transformer.used_variables:
                warnings.append(f"Variable '{var}' assigned but never used")

        report = generate_report(
            transformer.rules_applied,
            warnings,
            errors
        )

        return {
            "convertedCode": converted_code,
            "report": report
        }