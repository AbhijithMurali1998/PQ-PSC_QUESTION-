import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import "../style/subjects.css";

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    api("/subjects").then(setSubjects).catch(console.error);
  }, []);

  return (
    <div className="subjects-container">
      <h1 className="subjects-title">PSC Subjects</h1>

      {subjects.length === 0 ? (
        <div className="no-content">
          <div className="no-content-icon">!</div>

          <h3>No Content Available</h3>

          <p>
            There are no subjects available at the moment.
          </p>
        </div>
      ) : (
        <div className="subjects-grid">
          {subjects.map((subject) => (
            <Link to={`/questions?subject=${subject._id}`} key={subject._id}>
            <div className="subject-card">
              <h3>{subject.title}</h3>
              <p>{subject.description}</p>
            </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Subjects;