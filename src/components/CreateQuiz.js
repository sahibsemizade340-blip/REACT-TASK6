import React, { useState } from "react";
import "./CreateQuiz.css";

export default function CreateQuiz({ onSave, onBack }) {

  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("0");
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {

    if (
      !question.trim() ||
      options.some(option => !option.trim())
    ) {
      alert("Bütün sual və cavab xanalarını doldurun!");
      return;
    }

    const newQuestion = {
      question: question,
      options: options,
      answer: Number(answer)
    };

    setQuestions([...questions, newQuestion]);

    setQuestion("");
    setOptions(["", "", "", ""]);
    setAnswer("0");

    alert("Sual əlavə edildi!");
  };

  const createQuiz = () => {

    if (!title.trim()) {
      alert("Quiz üçün ad daxil edin!");
      return;
    }

    if (questions.length === 0) {
      alert("Ən azı bir sual əlavə edin!");
      return;
    }

    onSave(title, questions);
  };

  return (
    <div className="create-page">

      <h2>Yeni Quiz yarat</h2>

      <label>Quiz adı</label>

      <input
        type="text"
        placeholder="Məsələn: JavaScript Quiz"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <h3>Yeni sual əlavə et</h3>

      <label>Sual</label>

      <input
        type="text"
        placeholder="Sualı daxil edin"
        value={question}
        onChange={e => setQuestion(e.target.value)}
      />

      <label>Cavab variantları</label>

      {options.map((option, index) => (
        <input
          key={index}
          type="text"
          placeholder={`${index + 1}-ci cavab variantı`}
          value={option}
          onChange={e => {
            const updated = [...options];
            updated[index] = e.target.value;
            setOptions(updated);
          }}
        />
      ))}

      <label>Düzgün cavabı seçin</label>

      <select
        value={answer}
        onChange={e => setAnswer(e.target.value)}
      >
        <option value="0">1-ci variant</option>
        <option value="1">2-ci variant</option>
        <option value="2">3-cü variant</option>
        <option value="3">4-cü variant</option>
      </select>

      <p className="question-count">
        Əlavə edilmiş suallar: {questions.length}
      </p>

      <div className="create-buttons">

        <button className="add-question" onClick={addQuestion}>
          + Sual əlavə et
        </button>

        <button className="save-quiz" onClick={createQuiz}>
          Quiz yarat
        </button>

        <button className="back-quiz" onClick={onBack}>
          Geri
        </button>

      </div>

      {questions.length > 0 && (
        <div className="created-questions">
          <h3>Əlavə etdiyin suallar:</h3>

          {questions.map((item, index) => (
            <p key={index}>
              {index + 1}. {item.question}
            </p>
          ))}
        </div>
      )}

    </div>
  );
}

