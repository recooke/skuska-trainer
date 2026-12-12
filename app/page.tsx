"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ArchiveMenu from "@/components/archive-menu";
import HomeScreen from "@/components/home-screen";
import QuizScreen from "@/components/quiz-screen";
import SubjectScreen from "@/components/subject-screen";
import ThemeToggle from "@/components/theme-toggle";
import { SubjectId } from "@/data/subjects";
import { QuizMode } from "@/types/quiz";

export default function Page() {
  const [screen, setScreen] = useState<"home" | "subject" | "quiz">("home");
  const [subject, setSubject] = useState<SubjectId | null>(null);
  const [mode, setMode] = useState<QuizMode | null>(null);
  const isHomeScreen = screen !== "quiz";

  function openSubject(selectedSubject: SubjectId) {
    setSubject(selectedSubject);
    setMode(null);
    setScreen("subject");
  }

  function openMode(selectedMode: QuizMode) {
    setMode(selectedMode);
    setScreen("quiz");
  }

  function backToSubject() {
    setMode(null);
    setScreen(subject ? "subject" : "home");
  }

  function goHome() {
    setSubject(null);
    setMode(null);
    setScreen("home");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-200 px-4 py-8 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 md:px-8">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-180px] top-[-80px] h-[420px] w-[420px]">
          <div
            className={`h-full w-full rounded-full bg-pink-400/70 blur-3xl dark:bg-pink-500/40 ${
              isHomeScreen
                ? "animate-[blobFloat1_10s_ease-in-out_infinite]"
                : ""
            }`}
          />
        </div>

        <div className="absolute right-[-180px] top-[80px] h-[420px] w-[420px]">
          <div
            className={`h-full w-full rounded-full bg-blue-400/70 blur-3xl dark:bg-blue-500/40 ${
              isHomeScreen
                ? "animate-[blobFloat2_12s_ease-in-out_infinite]"
                : ""
            }`}
          />
        </div>

        <div className="absolute bottom-[-180px] left-[8%] h-[360px] w-[360px]">
          <div
            className={`h-full w-full rounded-full bg-violet-400/65 blur-3xl dark:bg-violet-500/35 ${
              isHomeScreen
                ? "animate-[blobFloat3_11s_ease-in-out_infinite]"
                : ""
            }`}
          />
        </div>

        <div className="absolute bottom-[-160px] right-[10%] h-[320px] w-[320px]">
          <div
            className={`h-full w-full rounded-full bg-cyan-400/65 blur-3xl dark:bg-cyan-500/35 ${
              isHomeScreen
                ? "animate-[blobFloat4_13s_ease-in-out_infinite]"
                : ""
            }`}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-center sm:text-left">
            <button onClick={goHome} className="cursor-pointer">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
                Skuska Trainer
              </h1>
            </button>
          </div>

          <div className="flex justify-center gap-3 sm:justify-end">
            <ArchiveMenu onSelect={openSubject} />
            <ThemeToggle />
          </div>
        </header>

        <AnimatePresence mode="wait">
          {screen === "home" ? (
            <motion.div
              key="home-screen"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <HomeScreen onSelect={openSubject} />
            </motion.div>
          ) : screen === "subject" && subject ? (
            <motion.div
              key={`subject-screen-${subject}`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <SubjectScreen
                subjectId={subject}
                onSelect={openMode}
                onBack={goHome}
              />
            </motion.div>
          ) : (
            mode && (
              <motion.div
                key={`quiz-screen-${mode}`}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <QuizScreen mode={mode} onBack={backToSubject} />
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
