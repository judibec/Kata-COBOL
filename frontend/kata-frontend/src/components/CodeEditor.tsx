import React from "react";

interface Props {
  code: string;
  setCode: (value: string) => void;
}

const CodeEditor: React.FC<Props> = ({ code, setCode }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();

      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      const tab = "    ";

      const newValue =
        code.substring(0, start) +
        tab +
        code.substring(end);

      setCode(newValue);

      // Mueve el cursor después del tab
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + tab.length;
      }, 0);
    }
  };
  return (
    <div>
      <h2 className="text-xl font-bold mb-2">COBOL</h2>
      <textarea
        className="w-full h-[500px] bg-gray-900 text-green-400 p-4 rounded font-mono"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribe tu código COBOL aquí..."
      />
    </div>
  );
};

export default CodeEditor;