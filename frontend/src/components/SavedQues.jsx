import React, { useEffect, useState } from "react";
import "../style/questions.css";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

const SavedQues = () => {
  const navigate = useNavigate();
  const [savedQuestions, setSavedQuestions] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("token")) return void navigate("/login");
    api("/saved")
      .then(setSavedQuestions)
      .catch((err) => err.status === 401 && navigate("/login"));
  }, [navigate]);

  const removeQuestion = async (id) => {
    try {
      await api(`/saved/${id}`, { method: "DELETE" });
      setSavedQuestions((list) => list.filter((q) => q._id !== id));
    } catch (err) {
      if (err.status === 401) navigate("/login");
      else alert(err.message);
    }
  };

  return (
    <div className="questions-container">
      <h1>Saved Questions</h1>

      {savedQuestions.length === 0 ? (
        <h3>No saved question</h3>
      ) : (
        savedQuestions.map((q, index) => (
          <div key={q._id} className="question-card">
            <h4>
              {index + 1}. {q.question}
            </h4>

            <ul>
              {q.options.map((opt, i) => (
                <li key={i}>{opt}</li>
              ))}
            </ul>

            <button
              className="remove-btn"
              onClick={() => removeQuestion(q._id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default SavedQues;