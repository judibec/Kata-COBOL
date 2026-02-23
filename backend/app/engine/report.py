def generate_report(rules_applied, warnings, errors):
    return {
        "rulesApplied": list(rules_applied),
        "warnings": warnings,
        "errors": errors
    }