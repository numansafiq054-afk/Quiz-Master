"use client";

import { useState } from "react";

const questions = [
  {
    category: "Geography",
    prompt: <>Which is the largest ocean on Earth?</>,
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: 2,
  },
  {
    category: "Science",
    prompt: <>What is the chemical symbol for gold?</>,
    options: ["Ag", "Au", "Go", "Gd"],
    answer: 1,
  },
  {
    category: "Literature",
    prompt: <>Who wrote the novel <em>Frankenstein</em>?</>,
    options: ["Mary Shelley", "Jane Austen", "Virginia Woolf", "Emily Brontë"],
    answer: 0,
  },
  {
    category: "Nature",
    prompt: <>What is the fastest land animal?</>,
    options: ["Lion", "Pronghorn", "Cheetah", "Greyhound"],
    answer: 2,
  },
  {
    category: "Art",
    prompt: <>Which artist painted <em>The Starry Night</em>?</>,
    options: ["Claude Monet", "Pablo Picasso", "Salvador Dalí", "Vincent van Gogh"],
    answer: 3,
  },
  {
    category: "Space",
    prompt: <>Which planet is known as the Red Planet?</>,
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1,
  },
  {
    category: "Food",
    prompt: <>Sushi traditionally comes from which country?</>,
    options: ["Thailand", "South Korea", "Japan", "Vietnam"],
    answer: 2,
  },
  {
    category: "Science",
    prompt: <>What is the largest organ in the human body?</>,
    options: ["The liver", "The skin", "The lungs", "The brain"],
    answer: 1,
  },
  {
    category: "Music",
    prompt: <>How many keys does a standard modern piano have?</>,
    options: ["66", "76", "88", "96"],
    answer: 2,
  },
  {
    category: "Nature",
    prompt: <>What is the only mammal capable of true flight?</>,
    options: ["Flying squirrel", "Sugar glider", "Colugo", "Bat"],
    answer: 3,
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
                  Ten questions, four choices each, and a little bit of everything.
                  No pressure—just see what you know.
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
