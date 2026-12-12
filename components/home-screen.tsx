import { motion } from "framer-motion";
import { subjects, SubjectId } from "@/data/subjects";

type Props = {
  onSelect: (subject: SubjectId) => void;
};

export default function HomeScreen({ onSelect }: Props) {
  const activeSubjects = subjects.filter((subject) => !subject.archived);

  return (
    <div className="relative flex min-h-[72vh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="w-full max-w-xl rounded-3xl border border-white/40 bg-white/75 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/70 md:p-10"
      >
        <h2 className="text-center text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
          Vyber si predmet
        </h2>

        <div className="mt-8 grid gap-4">
          {activeSubjects.map((subject) => (
            <motion.button
              key={subject.id}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(subject.id)}
              className="rounded-2xl bg-slate-900 px-6 py-4 text-lg font-semibold text-white shadow-md transition hover:bg-slate-800 hover:shadow-xl dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              {subject.title}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
