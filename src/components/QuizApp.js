import React, { useState } from "react";
import "./QuizApp.css";

import quizzes from "../data/quizzes";
import SubjectSelection from "./SubjectSelection";
import QuizQuestion from "./QuizQuestion";
import QuizResult from "./QuizResult";
import CreateQuiz from "./CreateQuiz";

export default function QuizApp() {
  const [customQuizzes, setCustomQuizzes] = useState({});
  const [subject, setSubject] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const allQuizzes = { ...quizzes, ...customQuizzes };

  const startQuiz = (name) => {
    setSubject(name);
    setQuestions(allQuizzes[name]);
    setAnswers({});
    setCurrent(0);
    setFinished(false);
    setShowCreate(false);
  };

  const selectAnswer = (index) => {
    setAnswers({
      ...answers,
      [current]: index
    });
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prevQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const submitQuiz = () => {
    setFinished(true);
  };

  const addNewQuiz = (name, newQuestions) => {
    setCustomQuizzes({
      ...customQuizzes,
      [name]: newQuestions
    });

    setSubject(name);
    setQuestions(newQuestions);
    setAnswers({});
    setCurrent(0);
    setFinished(false);
    setShowCreate(false);
  };

  const backHome = () => {
    setSubject("");
    setQuestions([]);
    setAnswers({});
    setFinished(false);
    setCurrent(0);
  };

  return (
    <div className="quiz-container">
      <div className="quiz-main">

        <h1 className="main-heading">Quiz Application UI</h1>

        <div className="quiz-content">

          {!subject && !showCreate && (
            <SubjectSelection
              quizzes={allQuizzes}
              startQuiz={startQuiz}
              openCreate={() => setShowCreate(true)}
            />
          )}

          {showCreate && (
            <CreateQuiz
              onSave={addNewQuiz}
              onBack={() => setShowCreate(false)}
            />
          )}

          {subject && !finished && (
            <QuizQuestion
              subject={subject}
              questions={questions}
              current={current}
              answers={answers}
              selectAnswer={selectAnswer}
              nextQuestion={nextQuestion}
              prevQuestion={prevQuestion}
              setCurrent={setCurrent}
              submitQuiz={submitQuiz}
            />
          )}

          {finished && (
            <QuizResult
              questions={questions}
              answers={answers}
              backHome={backHome}
              restart={() => startQuiz(subject)}
            />
          )}

        </div>
      </div>
    </div>
  );
}

