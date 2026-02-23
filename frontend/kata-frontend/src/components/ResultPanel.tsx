import React from "react";
import ReportPanel from "./ReportPanel";

interface Props {
  result: any;
  loading: boolean;
}

const ResultPanel: React.FC<Props> = ({ result, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <p className="text-gray-500">Procesando migración...</p>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Resultado</h2>

      {/* Código convertido */}
      <pre className="bg-gray-900 text-blue-400 p-4 rounded h-[200px] overflow-auto font-mono">
        {result.convertedCode}
      </pre>

      <ReportPanel report={result.report} />
    </div>
  );
};

export default ResultPanel;