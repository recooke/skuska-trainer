import { QuizMode } from "@/types/quiz";

export type SubjectId = "dti" | "ui";

export type Subject = {
  id: SubjectId;
  title: string;
  description: string;
  archived: boolean;
  tests: { mode: QuizMode; label: string }[];
};

export const subjects: Subject[] = [
  {
    id: "dti",
    title: "DTI",
    description: "Distribuované technológie",
    archived: false,
    tests: [
      { mode: "dti", label: "Otázky z prvej prednášky" },
      { mode: "dtiBook", label: "Otázky z učebnice" },
      { mode: "dtiBookExtra", label: "Ďalšie možné otázky" },
    ],
  },
  {
    id: "ui",
    title: "UI",
    description: "Umelá inteligencia",
    archived: true,
    tests: [
      { mode: "guaranteed", label: "Testy z minulého roka" },
      { mode: "extra", label: "Možné otázky ohľadom obsahu prednášky" },
    ],
  },
];

export function getSubject(id: SubjectId) {
  return subjects.find((subject) => subject.id === id)!;
}
