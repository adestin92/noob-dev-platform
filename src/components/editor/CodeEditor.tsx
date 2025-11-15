"use client";

import Editor from "@monaco-editor/react";
import { useState } from "react";

interface CodeEditorProps {
  defaultLanguage?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export default function CodeEditor({
  defaultLanguage = "python",
  defaultValue = "",
  onChange,
}: CodeEditorProps) {
  const [code, setCode] = useState(defaultValue);

  const handleEditorChange = (value?: string) => {
    setCode(value || "");
    if (onChange) onChange(value || "");
  };

  return (
    <div className="border rounded-lg overflow-hidden shadow-md">
      <Editor
        height="60vh"
        defaultLanguage={defaultLanguage}
        defaultValue={defaultValue}
        theme="vs-dark"
        onChange={handleEditorChange}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
    </div>
  );
}