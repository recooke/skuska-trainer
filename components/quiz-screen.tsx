"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { quizData } from "@/data/quiz-data";
import {
  arraysEqualAsSets,
  createSeededRandom,
  getRandomSeed,
  shuffleArray,
} from "@/lib/utils";
import { QuizMode } from "@/types/quiz";
import QuestionMedia from "./question-media";
import ResultsScreen from "./results-screen";

type Props = {
  mode: QuizMode;
  onBack: () => void;
};

export default function QuizScreen({ mode, onBack }: Props) {
  const dataset = quizData[mode];
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<
    Record<number, boolean>
  >({});
  const [shuffleEnabled, setShuffleEnabled] = useState(true);
  const [shuffleSeed, setShuffleSeed] = useState(getRandomSeed);
  const [finished, setFinished] = useState(false);

  const displayedQuestions = useMemo(() => {
    if (!shuffleEnabled) {
      return dataset.questions;
    }

    const random = createSeededRandom(shuffleSeed);

    return shuffleArray(dataset.questions, random).map((question) => ({
      ...question,
      options: shuffleArray(question.options, random),
    }));
  }, [dataset.questions, shuffleEnabled, shuffleSeed]);

  const results = useMemo(() => {
    return displayedQuestions.map((question) => {
      const userAnswers = answers[question.id] || [];
      return {
        question,
        userAnswers,
        isCorrect: arraysEqualAsSets(userAnswers, question.correctAnswers),
      };
    });
  }, [answers, displayedQuestions]);

  const score = useMemo(() => {
    return results.reduce((sum, result) => sum + Number(result.isCorrect), 0);
  }, [results]);

  const answeredCount = useMemo(() => {
    return dataset.questions.reduce((sum, question) => {
      return sum + Number((answers[question.id] || []).length > 0);
    }, 0);
  }, [answers, dataset.questions]);

  function handleSingleChange(questionId: number, value: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: [value] }));
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: false }));
  }

  function handleMultipleChange(questionId: number, optionId: string) {
    const current = answers[questionId] || [];
    const next = current.includes(optionId)
      ? current.filter((id) => id !== optionId)
      : [...current, optionId];

    setAnswers((prev) => ({ ...prev, [questionId]: next }));
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: false }));
  }

  function checkQuestion(questionId: number) {
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: true }));
  }

  function restart() {
    setAnswers({});
    setCheckedQuestions({});
    setShuffleSeed(getRandomSeed());
    setFinished(false);
  }

  function finishQuiz() {
    setFinished(true);
  }

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <ResultsScreen
          title={dataset.title}
          score={score}
          total={dataset.questions.length}
          results={results}
          onRestart={restart}
          onBackHome={onBack}
        />
      </motion.div>
    );
  }

  const hasQuestionSupplement = (
    question: (typeof dataset.questions)[number],
  ) =>
    Boolean(
      question.image ||
      question.table ||
      question.textBeforeTable ||
      question.textAfterTable ||
      question.textAfterImage ||
      question.codeSnippet,
    );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-2 font-medium text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          Späť
        </button>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <label className="flex cursor-pointer items-center gap-3 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
            <span>Premiešať otázky a odpovede</span>
            <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
              <input
                type="checkbox"
                checked={shuffleEnabled}
                onChange={(event) => setShuffleEnabled(event.target.checked)}
                className="peer sr-only"
              />
              <span className="absolute inset-0 rounded-full bg-slate-300 transition peer-checked:bg-slate-900 dark:bg-slate-700 dark:peer-checked:bg-slate-100" />
              <span className="absolute left-1 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-5 dark:bg-slate-950" />
            </span>
          </label>

          <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-slate-100 dark:text-slate-900">
            Odpovedané {answeredCount} z {dataset.questions.length}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-lg dark:bg-slate-900">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {dataset.title}
          </h2>
        </div>

        <div className="space-y-6">
          {results.map(({ question, userAnswers, isCorrect }, index) => {
            const checked = checkedQuestions[question.id];

            return (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="rounded-3xl border border-slate-200 p-6 dark:border-slate-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Otázka {index + 1} z {dataset.questions.length}
                      </div>

                      <div className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {question.type === "single"
                          ? "Jedna správna odpoveď"
                          : "Viac správnych odpovedí"}
                      </div>
                    </div>

                    {question.text && (
                      <h3 className="mt-2 whitespace-pre-line font-sans text-xl font-semibold leading-8 text-slate-900 dark:text-white">
                        {question.text}
                      </h3>
                    )}
                  </div>
                </div>

                {hasQuestionSupplement(question) && (
                  <div className="mt-5">
                    <QuestionMedia question={question} />
                  </div>
                )}

                <div className="mt-5 space-y-3">
                  {question.options.map((option) => {
                    const picked = userAnswers.includes(option.id);

                    const highlight = checked
                      ? question.correctAnswers.includes(option.id)
                        ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30"
                        : picked
                          ? "border-rose-500 bg-rose-50 dark:bg-rose-900/30"
                          : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
                      : picked
                        ? "border-slate-900 bg-slate-50 dark:border-slate-400 dark:bg-slate-800"
                        : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800";

                    return (
                      <motion.label
                        key={option.id}
                        layout
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${highlight}`}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.995 }}
                      >
                        {question.type === "single" ? (
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            checked={picked}
                            onChange={() =>
                              handleSingleChange(question.id, option.id)
                            }
                            className="mt-1"
                          />
                        ) : (
                          <input
                            type="checkbox"
                            checked={picked}
                            onChange={() =>
                              handleMultipleChange(question.id, option.id)
                            }
                            className="mt-1"
                          />
                        )}

                        <span className="whitespace-pre-line font-sans font-medium leading-7 text-slate-900 dark:text-slate-100">
                          {option.text}
                        </span>
                      </motion.label>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => checkQuestion(question.id)}
                    disabled={userAnswers.length === 0}
                    className="rounded-2xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    Skontrolovať túto otázku
                  </motion.button>
                </div>

                {checked && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className={`mt-4 rounded-2xl p-4 text-sm ${
                      isCorrect
                        ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200"
                        : "bg-amber-50 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200"
                    }`}
                  >
                    <div className="font-semibold">
                      {isCorrect
                        ? "Odpoveď je správna"
                        : "Odpoveď nie je správna"}
                    </div>
                    {question.explanation && (
                      <div className="mt-1 whitespace-pre-line font-sans leading-7">
                        {question.explanation}
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-slate-700">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              setCheckedQuestions(
                Object.fromEntries(
                  displayedQuestions.map((question) => [question.id, true]),
                ),
              )
            }
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            Skontrolovať všetko hneď
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={finishQuiz}
            className="rounded-2xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Dokončiť test a zobraziť výsledok
          </motion.button>
        </div>
      </div>
    </div>
  );
}
