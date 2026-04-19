import { motion } from "framer-motion";
import { QuizQuestion } from "@/types/quiz";

type QuestionResult = {
  question: QuizQuestion;
  userAnswers: string[];
  isCorrect: boolean;
};

type Props = {
  title: string;
  score: number;
  total: number;
  results: QuestionResult[];
  onRestart: () => void;
  onBackHome: () => void;
};

export default function ResultsScreen({
  title,
  score,
  total,
  results,
  onRestart,
  onBackHome,
}: Props) {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg dark:bg-slate-900">
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl font-bold text-slate-900 dark:text-white"
      >
        Test bol dokončený
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-2 text-slate-600 dark:text-slate-300"
      >
        {title}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="mt-6 rounded-2xl bg-slate-50 p-6 text-center dark:bg-slate-800"
      >
        <div className="text-sm text-slate-500 dark:text-slate-400">Tvoj výsledok</div>
        <div className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
          {score} / {total}
        </div>
      </motion.div>

      <div className="mt-6 space-y-4">
        {results.map(({ question, userAnswers, isCorrect }, index) => {
          const selectedOptions = question.options.filter((option) =>
            userAnswers.includes(option.id),
          );
          const correctOptions = question.options.filter((option) =>
            question.correctAnswers.includes(option.id),
          );

          return (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              className={`rounded-2xl border p-5 ${
                isCorrect
                  ? "border-emerald-200 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/30"
                  : "border-rose-200 bg-rose-50/80 dark:border-rose-800 dark:bg-rose-950/30"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Otázka {index + 1}
                  </div>
                  <h3 className="mt-1 whitespace-pre-line text-lg font-semibold text-slate-900 dark:text-white">
                    {question.text}
                  </h3>
                </div>

                <div
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    isCorrect
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200"
                      : "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-200"
                  }`}
                >
                  {isCorrect ? "Správne" : "Chyba"}
                </div>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                <div>
                  <span className="font-semibold">Tvoja odpoveď:</span>{" "}
                  {selectedOptions.length > 0
                    ? selectedOptions.map((option) => option.text).join(", ")
                    : "Bez odpovede"}
                </div>

                {!isCorrect && (
                  <div>
                    <span className="font-semibold">Správna odpoveď:</span>{" "}
                    {correctOptions.map((option) => option.text).join(", ")}
                  </div>
                )}

                {question.explanation && (
                  <div>
                    <span className="font-semibold">Vysvetlenie:</span>{" "}
                    <span className="whitespace-pre-line">
                      {question.explanation}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRestart}
          className="rounded-2xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          Spustiť znova
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBackHome}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Na hlavnú stránku
        </motion.button>
      </div>
    </div>
  );
}
