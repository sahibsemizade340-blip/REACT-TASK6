import React from "react";
import "./SubjectSelection.css";

export default function SubjectSelection({ quizzes, startQuiz, openCreate }) {
  return (
    <div className="subject-selection">

      <h2>Choose Your Quiz</h2>

      <div className="subject-area">

        {Object.keys(quizzes).map((name, index) => (
          <button
            key={name}
            className={`subject-card subject-${index % 3}`}
            onClick={() => startQuiz(name)}
          >
            {name === "Riyaziyyat" && "📐 "}
            {name === "Ana dili" && "📚 "}
            {name === "Python" && "💻 "}
            {name}
          </button>
        ))}

      </div>

      <button className="create-quiz-btn" onClick={openCreate}>
        + Yeni Quiz yarat
      </button>

    </div>
  );
}

