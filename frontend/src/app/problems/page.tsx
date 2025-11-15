import ProblemList from "@/components/problems/ProblemList";
import { MOCK_PROBLEMS } from "@/app/lib/mockProblems";

export const metadata = {
  title: "Problems | Learn Syntax",
};

export default function ProblemsPage() {
  const problems = MOCK_PROBLEMS; // Later: fetch from backend

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Practice Problems</h1>
      <ProblemList problems={problems} />
    </main>
  );
}
