import { motion } from "framer-motion";
import { getSubject, SubjectId } from "@/data/subjects";
import { QuizMode } from "@/types/quiz";

type Props = {
  subjectId: SubjectId;
  onSelect: (mode: QuizMode) => void;
  onBack: () => void;
};

export default function SubjectScreen({ subjectId, onSelect, onBack }: Props) {
  const subject = getSubject(subjectId);

  return (
    <div className="relative flex min-h-[72vh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="w-full max-w-xl rounded-3xl border border-white/40 bg-white/75 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/70 md:p-10"
      >
        <button
          onClick={onBack}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          ← Späť
        </button>

        <div className="mt-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
            {subject.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {subject.description}
            {subject.archived && " · archív"}
          </p>
        </div>

        <div className="mt-8 grid gap-4">
          {subject.tests.map((test, index) => (
            <motion.button
              key={test.mode}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(test.mode)}
              className={
                index === 0
                  ? "rounded-2xl bg-slate-900 px-6 py-4 text-lg font-semibold text-white shadow-md transition hover:bg-slate-800 hover:shadow-xl dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                  : "rounded-2xl border border-slate-300 bg-white px-6 py-4 text-lg font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              }
            >
              {test.label}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
