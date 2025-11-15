"use client";

import Link from "next/link";
import { Problem } from "@/app/lib/types";

export default function ProblemCard({ problem }: { problem: Problem }) {
  return (
    <Link
      href={`/problems/${problem.id}`}
      className="block p-4 border rounded hover:shadow-md transition"
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{problem.title}</h3>
        <span className="text-xs px-2 py-1 bg-gray-100 rounded">
          {problem.type.toUpperCase()}
        </span>
      </div>
      <p className="text-sm text-gray-600 mt-2 line-clamp-3">
        {problem.description}
      </p>
      {problem.difficulty && (
        <p className="text-xs mt-2 text-gray-400">
          Difficulty: {problem.difficulty}
        </p>
      )}
    </Link>
  );
}
