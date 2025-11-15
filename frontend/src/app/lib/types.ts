export type ProblemType = "mcq" | "short";

export interface Problem {
  id: string;
  title: string;
  type: ProblemType;
  difficulty?: "easy" | "medium" | "hard";
  description: string;
  choices?: string[];
  correct_answer?: string; // mock only
}
