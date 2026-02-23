import React from "react";
import { MigrationReport, TranscriptResponse } from "../types/transcript";

interface Props {
  report: MigrationReport;
}

const ReportPanel: React.FC<Props> = ({ report }) => {
  const hasWarnings = report.warnings.length > 0;
  const hasRules = report.rulesApplied.length > 0;
  const hasErrors = report.errors.length > 0

  if (!hasWarnings && !hasRules && !hasErrors) return null;

  return (
    <div className="mt-6 space-y-4">

      {/* Warnings */}
      {hasWarnings && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
          <h3 className="font-bold text-yellow-700 mb-2">Warnings</h3>
          <ul className="space-y-1 text-sm">
            {report.warnings.map((w, i) => (
              <li key={i}>⚠ {w}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Reglas */}
      {hasRules && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <h3 className="font-bold text-blue-700 mb-2">Reglas Aplicadas</h3>
          <ul className="space-y-1 text-sm">
            {report.rulesApplied.map((r, i) => (
              <li key={i}>✔ {r}</li>
            ))}
          </ul>
        </div>
      )}

      {hasErrors && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <h3 className="font-bold text-red-700 mb-2">Errores</h3>
          <ul className="space-y-1 text-sm">
            {report.errors.map((e, i) => (
              <li key={i}>❌ {e}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ReportPanel;