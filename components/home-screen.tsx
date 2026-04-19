import { motion } from "framer-motion";
import { QuizMode } from "@/types/quiz";

type Props = {
  onSelect: (mode: QuizMode) => void;
};

export default function HomeScreen({ onSelect }: Props) {
  return (
    <div className="relative flex min-h-[72vh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="w-full max-w-xl rounded-3xl border border-white/40 bg-white/75 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/70 md:p-10"
      >
        <h2 className="text-center text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
          Vyber si typ testovania
        </h2>

        <div className="mt-8 grid gap-4">
          <motion.button
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect("guaranteed")}
            className="rounded-2xl bg-slate-900 px-6 py-4 text-lg font-semibold text-white shadow-md transition hover:bg-slate-800 hover:shadow-xl dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Testy z minulého roka
          </motion.button>

          <motion.button
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect("extra")}
            className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-lg font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            Možné otázky ohľadom obsahu prednášky (Už čoskoro)
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
