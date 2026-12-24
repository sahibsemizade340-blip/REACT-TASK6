import React from "react";
import "./QuizResult.css";

export default function QuizResult({ questions, answers, backHome, restart }) {

  let score = 0;

  questions.forEach((question, index) => {
    if (answers[index] === question.answer) {
      score++;
    }
  });

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="result-page">

      <h2>Quiz tamamlandı!</h2>

      <div className="result-circle">
        <h1>{percentage}%</h1>
      </div>

      <h2>{score} / {questions.length} doğru cavab</h2>

      <p>Yanlış cavablar: {questions.length - score}</p>

      <p>Boş suallar: {
        questions.filter((q, index) => answers[index] === undefined).length
      }</p>

      <div className="result-buttons">

        <button onClick={backHome}>
          Ana səhifə
        </button>

        <button onClick={restart}>
          Yenidən başla
        </button>

      </div>

    </div>
  );
}

