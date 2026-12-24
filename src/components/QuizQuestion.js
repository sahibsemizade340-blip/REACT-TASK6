import React from "react";
import "./QuizQuestion.css";

export default function QuizQuestion({
  subject,
  questions,
  current,
  answers,
  selectAnswer,
  nextQuestion,
  prevQuestion,
  setCurrent,
  submitQuiz
}) {
  const question = questions[current];

  return (
    <div className="question-page">

      <div className="question-top">
        <h3>{subject} Quiz</h3>
        <span>Question {current + 1}/{questions.length}</span>
      </div>

      <div className="question-layout">

        <div className="question-left">

          <div className="question-box">
            <b>Question {current + 1}</b>
            <p>{question.question}</p>
          </div>

          <div className="options">

            {question.options.map((option, index) => (
              <button
                key={index}
                className={`option ${
                  answers[current] === index ? "selected" : ""
                }`}
                onClick={() => selectAnswer(index)}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            ))}

          </div>

          <div className="navigation-buttons">

            <button
              className="prev-btn"
              onClick={prevQuestion}
              disabled={current === 0}
            >
              Prev
            </button>

            {current === questions.length - 1 ? (
              <button className="submit-btn" onClick={submitQuiz}>
                Submit
              </button>
            ) : (
              <button className="next-btn" onClick={nextQuestion}>
                Next
              </button>
            )}

          </div>

          <div className="explanation">
            <b>Explanation</b>

            <p>
              {answers[current] === undefined
                ? "Bu sualı boş buraxa bilərsən. Next düyməsi ilə davam et."
                : "Cavabın seçildi. Nəticəni Submit düyməsindən sonra görə bilərsən."}
            </p>
          </div>

        </div>

        <div className="question-sidebar">

          <div className="sidebar-heading">
            <span>Questions</span>
            <span>Need Help ?</span>
          </div>

          <div className="question-numbers">

            {questions.map((item, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`number-btn ${
                  current === index
                    ? "active-number"
                    : answers[index] !== undefined
                    ? "answered-number"
                    : "empty-number"
                }`}
              >
                {index + 1}
              </button>
            ))}

          </div>

          <div className="number-info">
            <p><span className="blue-dot"></span> Cavablandırılıb</p>
            <p><span className="gray-dot"></span> Boş sual</p>
            <p><span className="red-dot"></span> Aktiv sual</p>
          </div>

        </div>

      </div>
    </div>
  );
}

