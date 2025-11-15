"use client";

import { useState, useEffect } from "react";
import CodeEditor from "@/components/editor/CodeEditor";

export default function ProblemDetail({ problemId }: { problemId: string }) {
  const [problem, setProblem] = useState<any>(null);
  const [code, setCode] = useState("");

  useEffect(() => {
    // Mock fetch
    const mockProblem = {
      id: problemId,
      title: "Sum of Two Numbers",
      description:
        "Write a function that returns the sum of two numbers provided as input.",
      starterCode: "def add(a, b):\n    # TODO: return the sum\n    pass",
      difficulty: "Easy",
      language: "python",
    };
    setProblem(mockProblem);
    setCode(mockProblem.starterCode);
  }, [problemId]);

  if (!problem) return <div className="p-6">Loading problem...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">{problem.title}</h1>
      <p className="text-gray-700 mb-4">{problem.description}</p>
      <p className="text-sm text-gray-500 mb-6">
        Difficulty: {problem.difficulty}
      </p>

      <CodeEditor
        defaultLanguage={problem.language}
        defaultValue={problem.starterCode}
        onChange={setCode}
      />

      <button
        className="mt-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        onClick={() => console.log("Run code:", code)}
      >
        Run Code
      </button>
    </div>
  );
}
