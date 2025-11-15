"use client";

import ProblemCard from "./ProblemCard";
import { Problem } from "@/app/lib/types";

export default function ProblemList({ problems }: { problems: Problem[] }) {
  return (
    <div className="grid gap-4">
      {problems.map((p) => (
        <ProblemCard key={p.id} problem={p} />
      ))}
    </div>
  );
}
