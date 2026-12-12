"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { subjects, SubjectId } from "@/data/subjects";

type Props = {
  onSelect: (subject: SubjectId) => void;
};

export default function ArchiveMenu({ onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const archivedSubjects = subjects.filter((subject) => subject.archived);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function select(id: SubjectId) {
    setOpen(false);
    onSelect(id);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        aria-label="Otvoriť archív"
        aria-expanded={open}
      >
        ☰ Archív
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="archive-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm"
            />
            <motion.aside
              key="archive-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed left-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col gap-6 border-r border-white/40 bg-white/95 p-6 shadow-2xl backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/95"
              role="dialog"
              aria-label="Archív"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Archív
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-1 text-lg text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  aria-label="Zavrieť archív"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400">
                Staršie predmety, ktoré už nie sú aktuálne.
              </p>

              <div className="grid gap-3">
                {archivedSubjects.map((subject) => (
                  <button
                    key={subject.id}
                    onClick={() => select(subject.id)}
                    className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-left transition hover:bg-slate-50 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <span className="block text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {subject.title}
                    </span>
                    <span className="block text-sm text-slate-600 dark:text-slate-400">
                      {subject.description} · {subject.tests.length} testy
                    </span>
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
