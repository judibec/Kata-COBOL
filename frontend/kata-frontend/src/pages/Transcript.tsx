import React, { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import ResultPanel from "../components/ResultPanel";
import { transcribeCobol, transcribeCobolFile } from "../services/api";

const TranscriptPage: React.FC = () => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleTranscribe = async () => {
    setLoading(true);
    try {
      const response = await transcribeCobol(code, language);
      setResult(response);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleFileUpload = async () => {
    if (!file) return;

    setLoading(true);
    try {
      const response = await transcribeCobolFile(file, language);
      setResult(response);
      setCode("");
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setResult(null);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">COBOL Migration</h1>

      {/* Selector + Botón */}
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <select
          className="p-2 border rounded"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="node">NodeJS</option>
        </select>

        {/* Transcribir Texto */}
        <button
          onClick={handleTranscribe}
          disabled={!code.trim() || !!file}
          className={`px-4 py-2 rounded text-white transition ${
            file
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Transcribiendo..." : "Transcribir Texto"}
        </button>

        {/* Subir Archivo */}
        {!file && (
          <label className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 cursor-pointer transition">
            Subir Archivo
            <input
              type="file"
              accept=".cbl,.cob"
              hidden
              onChange={(e) =>
                e.target.files && setFile(e.target.files[0])
              }
            />
          </label>
        )}

        {/* Mostrar archivo seleccionado */}
        {file && (
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded shadow">
            <span className="text-sm text-gray-700">
              📄 {file.name}
            </span>

            <button
              onClick={handleFileUpload}
              className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition"
            >
              Procesar
            </button>

            <button
              onClick={handleRemoveFile}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Eliminar
            </button>
          </div>
        )}
      </div>

      {/* Layout 2 columnas */}
      <div className="grid grid-cols-2 gap-6">
        <CodeEditor code={code} setCode={setCode} />
        <ResultPanel result={result} loading={loading} />
      </div>
    </div>
  );
};

export default TranscriptPage;