import React, { useState, useEffect } from "react";
import Question from "./Question";

const allQuestions = {
  easy: [
    {
      id: 1,
      question: "Capital of India?",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/India_Gate.jpg/320px-India_Gate.jpg",
      options: ["Chennai", "Delhi", "Mumbai"],
      answer: "Delhi"
    }
  ],
  medium: [
    {
      id: 2,
      question: "2 + 2 = ?",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Basic_arithmetic.svg/320px-Basic_arithmetic.svg.png",
      options: ["3", "4", "5"],
      answer: "4"
    }
  ],
  hard: [
    {
      id: 3,
      question: "React is a ____?",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/320px-React-icon.svg.png",
      options: ["Library", "Database", "Language"],
      answer: "Library"
    }
  ]
};

function Quiz() {
  const [level, setLevel] = useState(null);
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState({});
  const [showScore, setShowScore] = useState(false);
  const [savedScore, setSavedScore] = useState(null);

  useEffect(() => {
    const prev = localStorage.getItem("quizScore");
    if (prev) setSavedScore(prev);
  }, []);

  const questions = level ? allQuestions[level] : [];

  const handleAnswer = (id, option) => {
    setResponses({ ...responses, [id]: option });
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setLevel(null);
    setCurrent(0);
    setResponses({});
    setShowScore(false);
  };

  const score = questions.reduce((total, q) => {
    return responses[q.id] === q.answer ? total + 1 : total;
  }, 0);

  const saveScore = () => {
    localStorage.setItem("quizScore", score);
    setSavedScore(score);
  };

  // 🔹 LEVEL SELECTION
  if (!level) {
    return (
      <div className="container">
        <h1>Select Level</h1>

        <button onClick={() => setLevel("easy")}>Easy</button>
        <button onClick={() => setLevel("medium")}>Medium</button>
        <button onClick={() => setLevel("hard")}>Hard</button>

        {savedScore && <p>Previous Score: {savedScore}</p>}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Quiz ({level})</h1>

      {showScore ? (
        <div>
          <h2>Your Score: {score} / {questions.length}</h2>

          <button onClick={saveScore}>Save Score</button>
          <button onClick={restartQuiz}>Restart</button>

          {savedScore && <p>Previous Score: {savedScore}</p>}
        </div>
      ) : (
        <>
          <p>Question {current + 1}</p>

          <Question
            data={questions[current]}
            selected={responses[questions[current].id]}
            onAnswer={handleAnswer}
          />

          <button onClick={nextQuestion}>Next</button>
        </>
      )}
    </div>
  );
}

export default Quiz;