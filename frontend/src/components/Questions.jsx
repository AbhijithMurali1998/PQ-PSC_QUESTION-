import React, { useEffect, useState } from "react";
import { api } from "../api";
import "../style/questions.css";
import { useNavigate, useSearchParams } from "react-router-dom";

const Questions = () => {
  const navigate = useNavigate();

  const [params] = useSearchParams();
  const subject = params.get("subject") || "";
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api(`/questions?subject=${subject}`)
      .then((data) => {
        setQuestions(data);
        setMessage(data.length ? "" : "No questions yet");
      })
      .catch(() => setMessage("Cannot reach the server"));
  }, [subject]);

  const handleSave = async (q) => {
    if (!localStorage.getItem("token")) return navigate("/login");
    try {
      await api(`/saved/${q._id}`, { method: "POST" });
      navigate("/savedques");
    } catch (err) {
      if (err.status === 401) navigate("/login");
      else alert(err.message);
    }
  };

  const handleViewAnswer = (q) => navigate(`/questionview?id=${q._id}`);

  return (
    <div className="questions-container">
      <h1 className="questions-title">Practice Questions</h1>

      {message && <h3>{message}</h3>}

      {questions.map((q, index) => (
        <div key={q._id} className="question-card">
          <div className="card-header">
            <h4>
              {index + 1}. {q.question}
            </h4>

            <button
              className="bookmark-btn"
              onClick={() => handleSave(q)}
            >
              Save
            </button>
          </div>

          <ul>
            {q.options.map((opt, i) => (
              <li key={i}>{opt}</li>
            ))}
          </ul>

          <button
            className="answer-btn"
            onClick={() => handleViewAnswer(q)}
          >
            View Answer
          </button>
        </div>
      ))}
    </div>
  );
};

export default Questions;