import { Problem } from "./types";

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: "1",
    title: "Print Hello",
    type: "short",
    difficulty: "easy",
    description: "Write the output of: `print('Hello')`",
    correct_answer: "Hello",
  },
  {
    id: "2",
    title: "List indexing",
    type: "mcq",
    difficulty: "easy",
    description: "What value does `a[1]` produce for `a = [10, 20, 30]`?",
    choices: ["10", "20", "30", "IndexError"],
    correct_answer: "20",
  },
  {
    id: "3",
    title: "Function return",
    type: "short",
    difficulty: "medium",
    description: "What will `f()` return given `def f(): return 2+2`?",
    correct_answer: "4",
  },
];
