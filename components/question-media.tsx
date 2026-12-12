import Image from "next/image";
import { QuizQuestion } from "@/types/quiz";

type Props = {
  question: QuizQuestion;
};

export default function QuestionMedia({ question }: Props) {
  return (
    <div className="space-y-4">
      {question.codeSnippet && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 text-slate-100 shadow-sm dark:border-slate-700/80 dark:bg-slate-900">
          {question.codeLanguage && (
            <div className="border-b border-white/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-slate-400">
              {question.codeLanguage}
            </div>
          )}
          <pre className="overflow-x-auto px-4 py-4 text-sm leading-7">
            <code className="font-mono">{question.codeSnippet}</code>
          </pre>
        </div>
      )}

      {question.textBeforeTable && (
        <div className="whitespace-pre-line font-sans text-base leading-7 text-slate-700 dark:text-slate-200">
          {question.textBeforeTable}
        </div>
      )}

      {question.image && (
        <div className="overflow-hidden rounded-2xl">
          <div className="relative h-72 w-full">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${question.image}`}
              alt="Otazka obrázek"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {question.textAfterImage && (
        <div className="whitespace-pre-line font-sans text-base leading-7 text-slate-700 dark:text-slate-200">
          {question.textAfterImage}
        </div>
      )}

      {question.table && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left font-sans text-sm">
              <thead className="bg-slate-100/80 dark:bg-slate-800/80">
                <tr>
                  {question.table.headers.map((header) => (
                    <th
                      key={header}
                      className="border-b border-slate-200/80 px-4 py-3 font-medium text-slate-700 dark:border-slate-700/80 dark:text-slate-200"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {question.table.rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="bg-transparent transition hover:bg-slate-100/60 dark:hover:bg-slate-800/60"
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="border-b border-slate-200/80 px-4 py-3 text-slate-600 dark:border-slate-700/80 dark:text-slate-300"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {question.textAfterTable && (
        <div className="whitespace-pre-line font-sans text-base leading-7 text-slate-700 dark:text-slate-200">
          {question.textAfterTable}
        </div>
      )}
    </div>
  );
}
