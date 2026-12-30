import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api";
import "../style/questionview.css";

const QuestionView = () => {
  const [params] = useSearchParams();
  const id = params.get("id");
  const [data, setData] = useState(null);

  useEffect(() => {
    api(`/questions/${id}`).then(setData).catch(() => setData(null));
  }, [id]);

  if (!data) {
    return <h3 style={{ textAlign: "center" }}>No Question Selected</h3>;
  }

  return (
    <div className="qview-container">
      <h2>Question & Answer</h2>

      <div className="qview-card">
        <h4>
          {data.question}
        </h4>

        <ul>
          {data.options.map((opt, index) => (
            <li
              key={index}
              className={opt === data.answer ? "correct" : ""}
            >
              {opt}
            </li>
          ))}
        </ul>

        <p>
          <strong>Correct Answer:</strong> {data.answer}
        </p>

        <p>
          <strong>Explanation:</strong> {data.explanation}
        </p>
      </div>
    </div>
  );
};

export default QuestionView;