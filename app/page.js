"use client";

import { useState } from "react";

const questions = [
  {
    category: "Science",
    prompt: <>Which gas do plants absorb during photosynthesis?</>,
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    answer: 1,
  },
  {
    category: "Maths",
    prompt: <>What is 12 × 8?</>,
    options: ["86", "96", "108", "92"],
    answer: 1,
  },
  {
    category: "Computer Science",
    prompt: <>Which data structure follows the FIFO (first in, first out) rule?</>,
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: 1,
  },
  {
    category: "Python",
    prompt: <>What does <code>len([3, 7, 9])</code> return?</>,
    options: ["2", "3", "9", "An error"],
    answer: 1,
  },
  {
    category: "Science",
    prompt: <>What is the smallest unit of an element that keeps its chemical properties?</>,
    options: ["Atom", "Cell", "Molecule", "Proton"],
    answer: 0,
  },
  {
    category: "Maths",
    prompt: <>What is the sum of the interior angles of a triangle?</>,
    options: ["90°", "180°", "270°", "360°"],
    answer: 1,
  },
  {
    category: "Computer Science",
    prompt: <>What is the decimal value of the binary number <code>1010</code>?</>,
    options: ["8", "10", "12", "14"],
    answer: 1,
  },
  {
    category: "Python",
    prompt: <>What data type does <code>{"{ \"name\": \"Ada\" }"}</code> create?</>,
    options: ["List", "Tuple", "Dictionary", "Set"],
    answer: 2,
  },
  {
    category: "Maths",
    prompt: <>What is the square root of 144?</>,
    options: ["10", "11", "12", "14"],
    answer: 2,
  },
  {
    category: "Computer Science",
    prompt: <>What does HTML stand for?</>,
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language",
    ],
    answer: 0,
  },
];

const letters = ["A", "B", "C", "D"];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);

  const question = questions[currentQuestion];

  function startQuiz() {
    setStarted(true);
    setFinished(false);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswered(false);
  }

  function advance() {
    if (selectedAnswer === null) return;

    if (!answered) {
      if (selectedAnswer === question.answer) {
        setScore((currentScore) => currentScore + 1);
      }
      setAnswered(true);
      return;
    }

    if (currentQuestion === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentQuestion((current) => current + 1);
    setSelectedAnswer(null);
    setAnswered(false);
  }

  const percentage = Math.round((score / questions.length) * 100);
  const message =
    score === questions.length
      ? "A perfect score! Your curiosity is on another level."
      : score >= 7
        ? "Wonderful work. You know a little about a lot."
        : score >= 4
          ? "A lovely effort. There’s always more to discover."
          : "Every great mind starts with a question. Try again?";

  return (
    <>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Quiz Master home">
          <span className="brand-mark" aria-hidden="true">
            Q
          </span>
          <span>
            quiz<span className="brand-light">master</span>
          </span>
        </a>
        <span className="topbar-note">
          <span className="status-dot" /> A little test of everything
        </span>
      </header>

      <main>
        <section className="quiz-shell" aria-live="polite">
          <div className="quiz-content">
            {!started && (
              <div className="welcome-view">
                <div className="eyebrow">
                  <span className="sparkle" aria-hidden="true">
                    ✳
                  </span>{" "}
                  YOUR DAILY BRAIN BOOST
                </div>
                <h1>
                  Curiosity looks
                  <br />
                  good on <span>you.</span>
                </h1>
                <p className="intro">
                  Ten questions across Science, Maths, Computer Science, and Python.
                  Four choices each—just see what you know.
                </p>
                <div className="quiz-details">
                  <div className="detail-item">
                    <span className="detail-icon" aria-hidden="true">
                      ↗
                    </span>
                    <span>
                      <strong>10 questions</strong>
                      <small>Quick and curious</small>
                    </span>
                  </div>
                  <span className="detail-divider" aria-hidden="true" />
                  <div className="detail-item">
                    <span className="detail-icon clock-icon" aria-hidden="true">
                      ◷
                    </span>
                    <span>
                      <strong>~3 minutes</strong>
                      <small>Take your time</small>
                    </span>
                  </div>
                </div>
                <button
                  className="button button-primary start-button"
                  onClick={startQuiz}
                  type="button"
                >
                  Let’s play <span aria-hidden="true">→</span>
                </button>
                <p className="welcome-footnote">Just for fun. Your score stays with you.</p>
              </div>
            )}

            {started && !finished && (
              <div className="quiz-view">
                <div className="quiz-topline">
                  <span className="question-count">
                    QUESTION{" "}
                    <strong>{String(currentQuestion + 1).padStart(2, "0")}</strong>{" "}
                    <span aria-hidden="true">/</span> {String(questions.length).padStart(2, "0")}
                  </span>
                  <span className="category-tag">{question.category}</span>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label="Quiz progress"
                  aria-valuemin={1}
                  aria-valuemax={questions.length}
                  aria-valuenow={currentQuestion + 1}
                >
                  <div
                    className="progress-fill"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <h1 className="question-prompt">{question.prompt}</h1>
                <div className="options" role="group" aria-label="Answer choices">
                  {question.options.map((option, index) => {
                    const isCorrect = index === question.answer;
                    const isSelected = index === selectedAnswer;
                    const optionClass = [
                      "option",
                      answered && isCorrect && "is-correct",
                      answered && isSelected && !isCorrect && "is-incorrect",
                    ]
                      .filter(Boolean)
                      .join(" ");

                    return (
                      <button
                        aria-pressed={isSelected}
                        className={optionClass}
                        disabled={answered}
                        key={option}
                        onClick={() => setSelectedAnswer(index)}
                        type="button"
                      >
                        <span className="option-letter">{letters[index]}</span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
                <p
                  aria-live="polite"
                  className={`feedback ${
                    answered
                      ? selectedAnswer === question.answer
                        ? "correct"
                        : "incorrect"
                      : ""
                  }`}
                >
                  {answered
                    ? selectedAnswer === question.answer
                      ? "That’s right! Nice one."
                      : `Not quite — the answer is ${question.options[question.answer]}.`
                    : ""}
                </p>
                <button
                  className="button button-primary next-button"
                  disabled={selectedAnswer === null}
                  onClick={advance}
                  type="button"
                >
                  {!answered
                    ? "Check answer"
                    : currentQuestion === questions.length - 1
                      ? "See my score"
                      : "Next question"}{" "}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}

            {finished && (
              <div className="result-view">
                <div className="score-mark" aria-hidden="true">
                  {score === questions.length ? "✦" : "✳"}
                </div>
                <div className="eyebrow">THAT’S A WRAP</div>
                <h1>
                  {score === questions.length ? (
                    <>
                      Absolutely
                      <br />
                      brilliant.
                    </>
                  ) : (
                    <>
                      Look at
                      <br />
                      you go.
                    </>
                  )}
                </h1>
                <div
                  aria-label={`Your score is ${score} out of ${questions.length}`}
                  className="score-line"
                >
                  <span className="score-number">{score}</span>
                  <span className="score-total">/ {questions.length} correct</span>
                </div>
                <p className="result-message">{message}</p>
                <div className="result-summary">
                  <span>Overall score</span>
                  <strong>{percentage}%</strong>
                </div>
                <button
                  className="button button-primary start-button"
                  onClick={startQuiz}
                  type="button"
                >
                  Play again <span aria-hidden="true">↻</span>
                </button>
              </div>
            )}
          </div>
        </section>
        <footer className="page-footer">
          <span>MADE FOR THE JOY OF KNOWING</span>
          <span className="footer-star" aria-hidden="true">
            ✳
          </span>
          <span>TAKE A BREATH. TAKE A GUESS.</span>
        </footer>
      </main>
    </>
  );
}
